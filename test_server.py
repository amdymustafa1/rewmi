import json
import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import patch
from urllib.error import HTTPError
from urllib.request import Request, urlopen

import server


class RewmiHttpTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.original_database = server.DATABASE
        server.DATABASE = Path(self.temp_dir.name) / "rewmi.sqlite3"
        server.initialize_database()
        self.httpd = server.RewmiServer(("127.0.0.1", 0), server.Handler)
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()
        self.base = f"http://127.0.0.1:{self.httpd.server_port}"

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join()
        server.DATABASE = self.original_database
        server._report_attempts.clear()
        self.temp_dir.cleanup()

    def call(self, path, payload=None, headers=None):
        body = None if payload is None else json.dumps(payload).encode("utf-8")
        request = Request(
            self.base + path,
            data=body,
            headers={
                **({"Content-Type": "application/json"} if body else {}),
                **({"Origin": self.base, "X-Rewmi-Request": "1"} if body else {}),
                **(headers or {}),
            },
        )
        try:
            with urlopen(request) as response:
                return response.status, json.loads(response.read())
        except HTTPError as error:
            return error.code, json.loads(error.read())

    def call_multipart(self, path, fields, media):
        boundary = "rewmi-test-boundary"
        parts = []
        for name, value in fields.items():
            parts.extend(
                [
                    f"--{boundary}\r\n".encode(),
                    f'Content-Disposition: form-data; name="{name}"\r\n'.encode(),
                    b"Content-Type: text/plain; charset=UTF-8\r\n\r\n",
                    str(value).encode("utf-8"),
                    b"\r\n",
                ]
            )
        for name, (mime_type, content) in media.items():
            parts.extend(
                [
                    f"--{boundary}\r\n".encode(),
                    f'Content-Disposition: form-data; name="{name}"; filename="user-file"\r\n'.encode(),
                    f"Content-Type: {mime_type}\r\n\r\n".encode(),
                    content,
                    b"\r\n",
                ]
            )
        parts.append(f"--{boundary}--\r\n".encode())
        body = b"".join(parts)
        request = Request(
            self.base + path,
            data=body,
            headers={
                "Content-Type": f"multipart/form-data; boundary={boundary}",
                "Origin": self.base,
                "X-Rewmi-Request": "1",
            },
        )
        try:
            with urlopen(request) as response:
                return response.status, json.loads(response.read())
        except HTTPError as error:
            return error.code, json.loads(error.read())

    def test_bootstrap_discloses_demo_mode_and_includes_public_safety_content(self):
        status, payload = self.call("/api/bootstrap")
        self.assertEqual(status, 200)
        self.assertEqual(payload["mode"], "local-demo")
        self.assertTrue(all(report["status"] == "example" for report in payload["reports"]))
        self.assertEqual(len(payload["territories"]), 14)
        self.assertEqual(sum(len(items) for items in payload["territories"].values()), 46)
        self.assertEqual([contact["number"] for contact in payload["emergency_contacts"]], ["17", "18", "1515"])
        self.assertGreaterEqual(len(payload["campaigns"]), 3)

    def test_existing_database_migration_preserves_reports_and_adds_territory_fields(self):
        active_database = server.DATABASE
        server.DATABASE = Path(self.temp_dir.name) / "legacy.sqlite3"
        try:
            with server.connect() as db:
                db.execute(
                    """
                    CREATE TABLE reports (
                        id TEXT PRIMARY KEY, category TEXT NOT NULL, title TEXT NOT NULL,
                        description TEXT NOT NULL, city TEXT NOT NULL, area TEXT NOT NULL,
                        created_at TEXT NOT NULL, status TEXT NOT NULL
                    )
                    """
                )
                db.execute(
                    "INSERT INTO reports VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                    ("legacy-id", "road", "Ancienne alerte", "Description", "Dakar", "Plateau", "2026-01-01", "pending"),
                )
            server.initialize_database()
            with server.connect() as db:
                row = db.execute(
                    "SELECT id, city, region, department FROM reports WHERE id = 'legacy-id'"
                ).fetchone()
            self.assertEqual(
                (row["id"], row["city"], row["region"], row["department"]),
                ("legacy-id", "Dakar", "", ""),
            )
        finally:
            server.DATABASE = active_database

    def test_report_is_stored_as_pending_but_never_exposed_in_public_feed(self):
        report = {
            "category": "flood",
            "title": "Eau sur la route",
            "description": "De l'eau recouvre la chaussée.",
            "region": "Dakar",
            "department": "Pikine",
            "city": "Dakar",
            "area": "Près du marché",
            "safety_ack": True,
        }
        status, created = self.call("/api/reports", report)
        self.assertEqual(status, 201)
        self.assertEqual(created["status"], "pending")
        self.assertIn("pas publié", created["message"])
        with server.connect() as db:
            location = db.execute(
                "SELECT region, department FROM reports WHERE id = ?",
                (created["id"],),
            ).fetchone()
        self.assertEqual((location["region"], location["department"]), ("Dakar", "Pikine"))

        status, payload = self.call("/api/bootstrap")
        self.assertEqual(status, 200)
        self.assertNotIn(created["id"], {item["id"] for item in payload["reports"]})
        self.assertEqual(payload["pending_count"], 1)

    def test_report_requires_safety_confirmation_and_valid_category(self):
        report = {
            "category": "flood",
            "title": "Eau sur la route",
            "description": "De l'eau recouvre la chaussée.",
            "city": "Dakar",
            "area": "Près du marché",
        }
        self.assertEqual(self.call("/api/reports", report)[0], 400)
        report.update(safety_ack=True, category="unknown")
        self.assertEqual(self.call("/api/reports", report)[0], 400)
        report.update(category="flood", region="Dakar", department="Thiès")
        self.assertEqual(self.call("/api/reports", report)[0], 400)

    def test_write_requires_custom_header_and_matching_origin(self):
        payload = {"title": "test"}
        self.assertEqual(
            self.call("/api/reports", payload, {"X-Rewmi-Request": ""})[0],
            403,
        )
        self.assertEqual(
            self.call("/api/reports", payload, {"Origin": "https://evil.invalid"})[0],
            403,
        )

    def test_media_only_report_is_saved_locally_and_never_added_to_public_feed(self):
        image = b"\x89PNG\r\n\x1a\n" + b"\x00" * 24
        status, created = self.call_multipart(
            "/api/reports",
            {"safety_ack": "on"},
            {"media_photo": ("image/png", image)},
        )
        self.assertEqual(status, 201)
        self.assertEqual(created["status"], "pending")
        self.assertEqual(created["media"], [{"type": "photo", "size_bytes": len(image)}])

        with server.connect() as db:
            row = db.execute(
                "SELECT media_type, mime_type, content FROM report_media WHERE report_id = ?",
                (created["id"],),
            ).fetchone()
        self.assertEqual((row["media_type"], row["mime_type"], row["content"]), ("photo", "image/png", image))

        status, payload = self.call("/api/bootstrap")
        self.assertEqual(status, 200)
        self.assertNotIn(created["id"], {item["id"] for item in payload["reports"]})

    def test_copilot_requires_separate_summary_and_media_consent(self):
        image = b"\x89PNG\r\n\x1a\n" + b"\x00" * 24
        status, created = self.call_multipart(
            "/api/reports",
            {
                "category": "safety",
                "title": "Signalement test",
                "description": "Un danger est signalé.",
                "city": "Dakar",
                "area": "Lieu public",
                "safety_ack": "on",
            },
            {"media_photo": ("image/png", image)},
        )
        self.assertEqual(status, 201)
        path = f"/api/reports/{created['id']}/copilot"
        with patch("server.run_copilot_assistant", return_value="Restez en sécurité.") as copilot:
            self.assertEqual(
                self.call(path, {"question": "Que faire ?", "language": "fr"})[0],
                400,
            )
            status, answer = self.call(
                path,
                {"question": "Que faire ?", "language": "fr", "share_consent": True},
            )
            self.assertEqual(status, 200)
            self.assertEqual(answer["answer"], "Restez en sécurité.")
            self.assertEqual(copilot.call_args.args[3], [])
            self.assertEqual(
                self.call(
                    path,
                    {
                        "question": "Que faire ?",
                        "language": "fr",
                        "share_consent": True,
                        "include_media": True,
                    },
                )[0],
                400,
            )
            status, answer = self.call(
                path,
                {
                    "question": "Que faire ?",
                    "language": "fr",
                    "share_consent": True,
                    "include_media": True,
                    "share_media_consent": True,
                },
            )
            self.assertEqual(status, 200)
            attachments = copilot.call_args.args[3]
            self.assertEqual(len(attachments), 1)
            self.assertEqual(attachments[0]["mimeType"], "image/png")
            self.assertEqual(attachments[0]["data"], server.base64.b64encode(image).decode("ascii"))


if __name__ == "__main__":
    unittest.main()
