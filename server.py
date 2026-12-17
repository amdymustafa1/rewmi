#!/usr/bin/env python3
"""Rewmi: a local-first, Senegal-focused community safety app."""

import argparse
import base64
import hashlib
import importlib.util
import json
import re
import sqlite3
import threading
from datetime import datetime, timezone
from email.parser import BytesParser
from email.policy import default
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
from uuid import uuid4

from copilot_assistant import CopilotIntegrationError, get_copilot_status, run_copilot_assistant
from territory_data import SENEGAL_TERRITORIES


ROOT = Path(__file__).resolve().parent
DATABASE = ROOT / "data" / "rewmi.sqlite3"
MAX_BODY_BYTES = 42 * 1024 * 1024
REPORT_CATEGORIES = {
    "road",
    "flood",
    "fire",
    "health",
    "safety",
    "other",
}
MEDIA_LIMITS = {"photo": 8 * 1024 * 1024, "audio": 8 * 1024 * 1024, "video": 24 * 1024 * 1024, "document": 8 * 1024 * 1024}
FORM_FIELDS = {"category", "title", "description", "region", "department", "city", "area", "safety_ack"}
MEDIA_FIELDS = {"media_photo": "photo", "media_gallery": "photo", "media_audio": "audio", "media_video": "video", "media_document": "document"}
DEMO_REPORTS = [
    {
        "id": "demo-road",
        "category": "road",
        "title": "Exemple : obstacle sur une route",
        "description": "Exemple fictif pour découvrir le fonctionnement de Rewmi.",
        "region": "Dakar",
        "department": "Dakar",
        "city": "Dakar",
        "area": "Zone de démonstration",
        "created_at": "2026-01-01T10:00:00+00:00",
        "status": "example",
    },
    {
        "id": "demo-flood",
        "category": "flood",
        "title": "Exemple : fortes pluies",
        "description": "Exemple fictif. Aucun danger réel n'est signalé ici.",
        "region": "Thiès",
        "department": "Thiès",
        "city": "Thiès",
        "area": "Zone de démonstration",
        "created_at": "2026-01-01T09:00:00+00:00",
        "status": "example",
    },
]
CAMPAIGNS = [
    {
        "id": "rain",
        "category": "Pluie",
        "title": "Quand la pluie devient forte",
        "body": "Éloignez-vous des eaux qui montent. N'entrez pas dans une rue inondée, même à pied. Aidez les enfants et les personnes qui en ont besoin.",
        "action": "Éloigne-toi de l’eau",
        "icon": "☔",
    },
    {
        "id": "fire",
        "category": "Incendie",
        "title": "En cas de feu",
        "body": "Sortez du bâtiment sans prendre vos affaires. Ne retournez pas à l'intérieur. Appelez les secours depuis un endroit sûr.",
        "action": "Sors et appelle les secours",
        "icon": "🔥",
    },
    {
        "id": "road",
        "category": "Route",
        "title": "Plus de sécurité sur la route",
        "body": "Regardez des deux côtés avant de traverser. La nuit, portez si possible un vêtement clair. Évitez le téléphone en traversant.",
        "action": "Regarde avant de traverser",
        "icon": "🛣️",
    },
]

SCHEMA = """
CREATE TABLE IF NOT EXISTS reports (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    region TEXT NOT NULL DEFAULT '',
    department TEXT NOT NULL DEFAULT '',
    city TEXT NOT NULL,
    area TEXT NOT NULL,
    created_at TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('pending', 'published', 'closed'))
);
CREATE INDEX IF NOT EXISTS reports_status_created ON reports(status, created_at);
CREATE TABLE IF NOT EXISTS report_media (
    id TEXT PRIMARY KEY,
    report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
    media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'audio', 'video', 'document')),
    mime_type TEXT NOT NULL,
    size_bytes INTEGER NOT NULL,
    sha256 TEXT NOT NULL,
    content BLOB NOT NULL,
    created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS report_media_report_id ON report_media(report_id);
"""

_rate_lock = threading.Lock()
_report_attempts = {}


def connect():
    DATABASE.parent.mkdir(parents=True, exist_ok=True)
    db = sqlite3.connect(DATABASE, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def initialize_database():
    with connect() as db:
        db.executescript(SCHEMA)
        media_sql_row = db.execute(
            "SELECT sql FROM sqlite_master WHERE type='table' AND name='report_media'"
        ).fetchone()
        if media_sql_row and "'document'" not in (media_sql_row[0] or ""):
            db.execute(
                """
                CREATE TABLE report_media_v2 (
                    id TEXT PRIMARY KEY,
                    report_id TEXT NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
                    media_type TEXT NOT NULL CHECK (media_type IN ('photo', 'audio', 'video', 'document')),
                    mime_type TEXT NOT NULL,
                    size_bytes INTEGER NOT NULL,
                    sha256 TEXT NOT NULL,
                    content BLOB NOT NULL,
                    created_at TEXT NOT NULL
                )
                """
            )
            db.execute("INSERT INTO report_media_v2 SELECT * FROM report_media")
            db.execute("DROP TABLE report_media")
            db.execute("ALTER TABLE report_media_v2 RENAME TO report_media")
            db.execute("CREATE INDEX IF NOT EXISTS report_media_report_id ON report_media(report_id)")
        columns = {row["name"] for row in db.execute("PRAGMA table_info(reports)")}
        if "region" not in columns:
            db.execute("ALTER TABLE reports ADD COLUMN region TEXT NOT NULL DEFAULT ''")
        if "department" not in columns:
            db.execute("ALTER TABLE reports ADD COLUMN department TEXT NOT NULL DEFAULT ''")


def normalize_text(value):
    return " ".join(value.strip().split()) if isinstance(value, str) else ""


def valid_text(value, maximum):
    return bool(value) and len(value) <= maximum and not any(
        ord(char) < 32 and char not in "\t\n\r" for char in value
    )


def valid_media_signature(media_type, mime_type, content):
    mime_type = mime_type.split(";", 1)[0].strip().lower()
    if media_type == "photo":
        if mime_type not in {"image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"}:
            return False
        return (
            content.startswith(b"\xff\xd8\xff")
            or content.startswith(b"\x89PNG\r\n\x1a\n")
            or (content.startswith(b"RIFF") and content[8:12] == b"WEBP")
            or (
                len(content) >= 12
                and content[4:8] == b"ftyp"
                and content[8:12] in {b"heic", b"heix", b"hevc", b"hevx", b"mif1", b"msf1"}
            )
        )
    if media_type == "audio":
        if mime_type not in {
            "audio/aac", "audio/mp3", "audio/mpeg", "audio/mp4", "audio/ogg",
            "audio/wav", "audio/webm", "audio/x-wav", "audio/3gpp",
        }:
            return False
        return (
            content.startswith(b"ID3")
            or content.startswith(b"OggS")
            or (content.startswith(b"RIFF") and content[8:12] == b"WAVE")
            or (content.startswith(b"\x1aE\xdf\xa3") and mime_type == "audio/webm")
            or (content.startswith(b"\xff\xf1") or content.startswith(b"\xff\xf9"))
            or (len(content) >= 12 and content[4:8] == b"ftyp")
            or (len(content) >= 2 and content[0] == 0xff and content[1] & 0xe0 == 0xe0)
        )
    if media_type == "video":
        if mime_type not in {"video/mp4", "video/webm", "video/quicktime", "video/3gpp"}:
            return False
        return (
            content.startswith(b"\x1aE\xdf\xa3") and mime_type == "video/webm"
        ) or (len(content) >= 12 and content[4:8] == b"ftyp")
    if media_type == "document":
        if mime_type not in {"application/pdf", "text/plain"}:
            return False
        return mime_type == "text/plain" or content.startswith(b"%PDF-")
    return False


def report_attempts_blocked(address):
    now = datetime.now(timezone.utc).timestamp()
    with _rate_lock:
        recent = [instant for instant in _report_attempts.get(address, []) if now - instant < 3600]
        _report_attempts[address] = recent
        if len(recent) >= 8:
            return True
        recent.append(now)
        return False


def public_reports(db):
    saved = db.execute(
        """
        SELECT id, category, title, description, region, department, city, area, created_at, status
        FROM reports WHERE status = 'published'
        ORDER BY created_at DESC LIMIT 50
        """
    ).fetchall()
    return [dict(row) for row in saved] + DEMO_REPORTS


class RewmiServer(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True


class Handler(BaseHTTPRequestHandler):
    server_version = "RewmiLocal/1.0"
    sys_version = ""

    def log_message(self, fmt, *args):
        print(f"[Rewmi] {self.address_string()} - {fmt % args}")

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Permissions-Policy", "geolocation=(self), camera=(self), microphone=(self)")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; style-src 'self' 'unsafe-inline'; "
            "script-src 'self'; img-src 'self' data: blob:; media-src 'self' blob:; connect-src 'self'; "
            "frame-src https://www.openstreetmap.org; "
            "base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
        )
        super().end_headers()

    def respond(self, status, payload, content_type="application/json; charset=utf-8"):
        body = (
            json.dumps(payload, ensure_ascii=False).encode("utf-8")
            if content_type.startswith("application/json")
            else payload
        )
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store" if content_type.startswith("application/json") else "no-cache")
        self.end_headers()
        self.wfile.write(body)

    def local_request(self):
        host = self.headers.get("Host", "").split(":", 1)[0].strip("[]").lower()
        return (
            host in {"127.0.0.1", "localhost", "::1"}
            or host.endswith(".devtunnels.ms")
            or host.endswith(".eun1.devtunnels.ms")
        )

    def check_write_request(self):
        if not self.local_request():
            self.respond(403, {"error": "Cette application accepte uniquement les requêtes locales."})
            return False
        origin = self.headers.get("Origin")
        if origin:
            host = self.headers.get("Host", "")
            scheme = "https" if host.lower().endswith(".devtunnels.ms") else "http"
            expected = f"{scheme}://{host}"
            if origin.rstrip("/") != expected.rstrip("/"):
                self.respond(403, {"error": "Origine de requête non autorisée."})
                return False
        if self.headers.get("X-Rewmi-Request") != "1":
            self.respond(403, {"error": "En-tête de requête requis."})
            return False
        if self.headers.get_content_type() not in {"application/json", "multipart/form-data"}:
            self.respond(415, {"error": "Le format attendu est JSON ou multipart/form-data."})
            return False
        return True

    def read_payload(self):
        raw_length = self.headers.get("Content-Length", "")
        try:
            length = int(raw_length)
        except ValueError:
            self.respond(400, {"error": "Taille de requête invalide."})
            return None
        if length < 1 or length > MAX_BODY_BYTES:
            self.respond(413, {"error": "La requête dépasse la taille autorisée."})
            return None
        body = self.rfile.read(length)
        if len(body) != length:
            self.respond(400, {"error": "La requête reçue est incomplète."})
            return None
        if self.headers.get_content_type() == "multipart/form-data":
            content_type = self.headers.get("Content-Type", "")
            try:
                wrapped = (
                    "MIME-Version: 1.0\r\nContent-Type: "
                    + content_type
                    + "\r\n\r\n"
                ).encode("ascii") + body
                message = BytesParser(policy=default).parsebytes(wrapped)
            except (UnicodeEncodeError, ValueError):
                self.respond(400, {"error": "Le formulaire multimédia est invalide."})
                return None
            if not message.is_multipart() or message.defects:
                self.respond(400, {"error": "Le formulaire multimédia est invalide."})
                return None
            payload = {}
            media = []
            seen_fields = set()
            seen_media = set()
            for part in message.iter_parts():
                field = part.get_param("name", header="content-disposition")
                if part.get_content_disposition() != "form-data" or not isinstance(field, str):
                    self.respond(400, {"error": "Un champ du formulaire est invalide."})
                    return None
                file_name = part.get_filename()
                if field in MEDIA_FIELDS:
                    media_type = MEDIA_FIELDS[field]
                    mime_type = part.get_content_type().lower()
                    if field == "media_gallery" and mime_type.startswith("video/"):
                        media_type = "video"
                    content = part.get_payload(decode=True) or b""
                    if (
                        file_name is None
                        or media_type in seen_media
                        or not content
                        or len(content) > MEDIA_LIMITS[media_type]
                        or not valid_media_signature(media_type, mime_type, content)
                    ):
                        self.respond(
                            400,
                            {"error": f"Le fichier {media_type} est invalide, non pris en charge ou trop volumineux."},
                        )
                        return None
                    seen_media.add(media_type)
                    media.append(
                        {
                            "media_type": media_type,
                            "mime_type": mime_type,
                            "content": content,
                        }
                    )
                elif field in FORM_FIELDS and file_name is None:
                    if field in seen_fields:
                        self.respond(400, {"error": "Un champ du formulaire a été répété."})
                        return None
                    raw_value = part.get_payload(decode=True) or b""
                    try:
                        value = raw_value.decode(part.get_content_charset() or "utf-8")
                    except (LookupError, UnicodeDecodeError):
                        self.respond(400, {"error": "Un champ du formulaire contient un texte invalide."})
                        return None
                    payload[field] = value == "on" if field == "safety_ack" else value
                    seen_fields.add(field)
                else:
                    self.respond(400, {"error": "Le formulaire contient un champ non autorisé."})
                    return None
            payload["_media"] = media
            return payload
        try:
            payload = json.loads(body)
        except (json.JSONDecodeError, UnicodeDecodeError):
            self.respond(400, {"error": "Le JSON envoyé est invalide."})
            return None
        if not isinstance(payload, dict):
            self.respond(400, {"error": "Un objet JSON est attendu."})
            return None
        if "_media" in payload:
            self.respond(400, {"error": "Les fichiers doivent être envoyés comme pièces jointes."})
            return None
        payload["_media"] = []
        return payload

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/":
            self.respond(200, (ROOT / "index.html").read_bytes(), "text/html; charset=utf-8")
            return
        if path in {"/app.js", "/styles.css", "/manifest.webmanifest", "/service-worker.js", "/icon.svg"}:
            content_types = {
                "/app.js": "text/javascript; charset=utf-8",
                "/styles.css": "text/css; charset=utf-8",
                "/manifest.webmanifest": "application/manifest+json; charset=utf-8",
                "/service-worker.js": "text/javascript; charset=utf-8",
                "/icon.svg": "image/svg+xml",
            }
            self.respond(200, (ROOT / path.lstrip("/")).read_bytes(), content_types[path])
            return
        if path == "/api/bootstrap":
            with connect() as db:
                pending = db.execute(
                    "SELECT COUNT(*) FROM reports WHERE status = 'pending'"
                ).fetchone()[0]
                reports = public_reports(db)
            self.respond(
                200,
                {
                    "app": "Rewmi",
                    "mode": "local-demo",
                    "reports": reports,
                    "territories": SENEGAL_TERRITORIES,
                    "pending_count": pending,
                    "campaigns": CAMPAIGNS,
                    "emergency_contacts": [
                        {"name": "Police secours", "number": "17", "icon": "🚓"},
                        {"name": "Sapeurs-pompiers", "number": "18", "icon": "🚒"},
                        {"name": "SAMU", "number": "1515", "icon": "🚑"},
                    ],
                },
            )
            return
        if path == "/api/health":
            self.respond(200, {"ok": True, "storage": "local SQLite"})
            return
        if path == "/api/copilot/status":
            copilot_status = get_copilot_status()
            self.respond(
                200,
                {
                    "available": copilot_status["authenticated"],
                    "sdk_available": copilot_status["sdk_available"],
                    "authenticated": copilot_status["authenticated"],
                    "status_message": copilot_status.get("status_message"),
                    "requires_user_consent": True,
                    "media_shared_by_default": False,
                },
            )
            return
        if path == "/api/operations/reports":
            if not self.local_request() or self.headers.get("X-Rewmi-Request") != "1":
                self.respond(403, {"error": "Accès professionnel local requis."})
                return
            with connect() as db:
                rows = db.execute(
                    """
                    SELECT id, category, title, description, region, department, city, area, created_at, status
                    FROM reports
                    ORDER BY created_at DESC LIMIT 200
                    """
                ).fetchall()
            self.respond(200, {"reports": [dict(row) for row in rows]})
            return
        self.respond(404, {"error": "Page introuvable."})

    def do_PATCH(self):
        if not self.check_write_request():
            return
        if not re.fullmatch(r"/api/operations/reports/[0-9a-fA-F-]{36}", urlparse(self.path).path):
            self.respond(404, {"error": "Action introuvable."})
            return
        report_id = urlparse(self.path).path.rsplit("/", 1)[1]
        payload = self.read_payload()
        if payload is None:
            return
        status = normalize_text(payload.get("status"))
        if status not in {"pending", "published", "closed"}:
            self.respond(400, {"error": "Statut invalide."})
            return
        with connect() as db:
            changed = db.execute(
                "UPDATE reports SET status = ? WHERE id = ?", (status, report_id)
            )
            if changed.rowcount != 1:
                self.respond(404, {"error": "Signalement introuvable."})
                return
        self.respond(200, {"id": report_id, "status": status})

    def do_POST(self):
        if not self.check_write_request():
            return
        path = urlparse(self.path).path
        if path == "/api/copilot/agent":
            payload = self.read_payload()
            if payload is None:
                return
            if payload.get("consent") is not True:
                self.respond(400, {"error": "Votre accord est nécessaire avant d'interroger Copilot."})
                return
            question = normalize_text(payload.get("question"))
            language = normalize_text(payload.get("language")) or "fr"
            if not valid_text(question, 500) or language not in {"fr", "en", "wo", "fuc", "srr"}:
                self.respond(400, {"error": "La question ou la langue choisie est invalide."})
                return
            context = (
                "Rewmi Sénégal — agent d'orientation des services publics. "
                "Services: Police nationale, Gendarmerie, Garde nationale, "
                "Sapeurs-pompiers, SAMU/santé, mairies, Douanes, Eaux & forêts "
                "et Protection civile/ORSEC. Orienter vers le bon service, expliquer "
                "les prochaines étapes et rappeler qu'une situation immédiate nécessite "
                "les secours directement. Ne pas prétendre transmettre une demande. "
            )
            synthetic_report = {
                "category": "other",
                "title": "Question générale Rewmi",
                "description": context + "Question utilisateur: " + question,
                "region": "",
                "department": "",
                "city": "",
                "area": "",
            }
            try:
                answer = run_copilot_assistant(synthetic_report, question, language, [])
            except CopilotIntegrationError as error:
                self.respond(503, {"error": str(error)})
                return
            self.respond(200, {"answer": answer[:4000]})
            return
        copilot_match = re.fullmatch(r"/api/reports/([0-9a-fA-F-]{36})/copilot", path)
        if copilot_match:
            self.handle_copilot(copilot_match.group(1))
            return
        if path != "/api/reports":
            self.respond(404, {"error": "Action introuvable."})
            return
        address = self.client_address[0]
        if report_attempts_blocked(address):
            self.respond(429, {"error": "Trop de signalements depuis cet appareil. Réessayez plus tard."})
            return
        payload = self.read_payload()
        if payload is None:
            return

        category = normalize_text(payload.get("category")) or "other"
        title = normalize_text(payload.get("title"))
        description = normalize_text(payload.get("description"))
        region = normalize_text(payload.get("region"))
        department = normalize_text(payload.get("department"))
        city = normalize_text(payload.get("city"))
        area = normalize_text(payload.get("area"))
        media = payload["_media"]
        if category not in REPORT_CATEGORIES:
            self.respond(400, {"error": "Choisissez un type de danger dans la liste."})
            return
        if region and region not in SENEGAL_TERRITORIES:
            self.respond(400, {"error": "Choisissez une région valide du Sénégal."})
            return
        if department and (not region or department not in SENEGAL_TERRITORIES[region]):
            self.respond(400, {"error": "Le département ne correspond pas à la région choisie."})
            return
        if not title and media:
            title = "Signalement avec " + ", ".join(item["media_type"] for item in media)
        if not description and media:
            description = "Média joint au signalement ; contenu à vérifier."
        fields = (
            ("title", title, 100, "Ajoutez un titre court ou joignez un média."),
            ("description", description, 420, "Ajoutez une courte description ou joignez un média."),
            ("region", region, 80, "Le nom de la région est trop long."),
            ("department", department, 80, "Le nom du département est trop long."),
            ("city", city, 80, "Le nom de la ville est trop long."),
            ("area", area, 100, "Le nom du quartier est trop long."),
        )
        for _, value, maximum, error in fields:
            if value and not valid_text(value, maximum):
                self.respond(400, {"error": error})
                return
        if not media and (not title or not description):
            self.respond(400, {"error": "Ajoutez une description ou joignez une photo, un audio ou une vidéo."})
            return
        if payload.get("safety_ack") is not True:
            self.respond(400, {"error": "Confirmez les règles de sécurité avant d'envoyer."})
            return

        report_id = str(uuid4())
        now = datetime.now(timezone.utc).isoformat()
        with connect() as db:
            db.execute(
                """
                INSERT INTO reports
                (id, category, title, description, region, department, city, area, created_at, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                """,
                (report_id, category, title, description, region, department, city or "", area or "", now),
            )
            for item in media:
                db.execute(
                    """
                    INSERT INTO report_media
                    (id, report_id, media_type, mime_type, size_bytes, sha256, content, created_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    (
                        str(uuid4()),
                        report_id,
                        item["media_type"],
                        item["mime_type"],
                        len(item["content"]),
                        hashlib.sha256(item["content"]).hexdigest(),
                        item["content"],
                        now,
                    ),
                )
        self.respond(
            201,
            {
                "id": report_id,
                "status": "pending",
                "message": "Signalement enregistré sur cet ordinateur, pas publié et non transmis aux secours.",
                "media": [
                    {"type": item["media_type"], "size_bytes": len(item["content"])}
                    for item in media
                ],
            },
        )

    def handle_copilot(self, report_id):
        payload = self.read_payload()
        if payload is None:
            return
        if payload.get("share_consent") is not True:
            self.respond(400, {"error": "Votre accord est nécessaire avant d'envoyer un résumé à Copilot."})
            return
        question = normalize_text(payload.get("question"))
        language = normalize_text(payload.get("language"))
        include_media = payload.get("include_media") is True
        if not valid_text(question, 500) or language not in {"fr", "en", "wo", "fuc", "srr"}:
            self.respond(400, {"error": "La question ou la langue choisie est invalide."})
            return
        if include_media and payload.get("share_media_consent") is not True:
            self.respond(400, {"error": "Votre accord distinct est nécessaire pour partager les médias."})
            return

        with connect() as db:
            report = db.execute(
                "SELECT id, category, title, description, region, department, city, area FROM reports WHERE id = ?",
                (report_id,),
            ).fetchone()
            if report is None:
                self.respond(404, {"error": "Signalement introuvable."})
                return
            attachments = []
            if include_media:
                attachments = [
                    {
                        "type": "blob",
                        "data": base64.b64encode(row["content"]).decode("ascii"),
                        "mimeType": row["mime_type"],
                        "displayName": row["media_type"],
                    }
                    for row in db.execute(
                        "SELECT media_type, mime_type, content FROM report_media WHERE report_id = ?",
                        (report_id,),
                    ).fetchall()
                ]

        try:
            answer = run_copilot_assistant(dict(report), question, language, attachments)
        except CopilotIntegrationError as error:
            self.respond(503, {"error": str(error)})
            return
        if not isinstance(answer, str) or not answer.strip():
            self.respond(502, {"error": "Copilot n'a pas fourni de réponse. Votre alerte est toujours enregistrée."})
            return
        self.respond(200, {"answer": answer.strip()[:4000]})

    def do_OPTIONS(self):
        self.send_response(405)
        self.send_header("Allow", "GET, POST")
        self.end_headers()


def main():
    parser = argparse.ArgumentParser(description="Lancer Rewmi sur cet ordinateur.")
    parser.add_argument("--host", default="127.0.0.1", help="Adresse d'écoute (défaut : ordinateur local)")
    parser.add_argument("--port", type=int, default=8766, help="Port HTTP (défaut : 8766)")
    args = parser.parse_args()
    initialize_database()
    server = RewmiServer((args.host, args.port), Handler)
    print(f"Rewmi est disponible sur http://{args.host}:{args.port}")
    print("Les données sont enregistrées localement. Arrêter avec Ctrl+C.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nArrêt de Rewmi.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
