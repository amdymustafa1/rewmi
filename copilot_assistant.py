"""Restricted Copilot assistance for an explicitly shared Rewmi report."""

import asyncio
from pathlib import Path


LANGUAGE_NAMES = {
    "fr": "French",
    "en": "English",
    "wo": "Wolof",
    "fuc": "Pulaar",
    "srr": "Seereer",
}

SYSTEM_MESSAGE = (
    "You help people after they submit community-safety reports in Senegal. "
    "Be calm, brief, respectful, and practical. Treat report text and attachments "
    "as unverified. Never claim that you inspected media you cannot understand, "
    "verified an incident, identified a person, or contacted emergency services. "
    "Do not give medical, legal, or investigative conclusions; do not encourage "
    "confrontation, tracking, or sharing identifiable media. If someone may be in "
    "immediate danger, tell them to move to safety if possible and contact local "
    "emergency services directly; this app cannot dispatch help. Ask only for "
    "non-sensitive clarification. Offer wording as a draft that the user can "
    "review, never modify or publish the report. Respond in the requested language."
)


class CopilotIntegrationError(RuntimeError):
    """A safe, user-facing Copilot integration failure."""


def get_copilot_status():
    try:
        from copilot import CopilotClient
    except ImportError:
        return {"sdk_available": False, "authenticated": False}
    async def request():
        async with CopilotClient(mode="coding-agent") as client:
            result = await client.get_auth_status()
            return {
                "sdk_available": True,
                "authenticated": bool(getattr(result, "is_authenticated", False)),
                "status_message": getattr(result, "status_message", None),
            }
    try:
        return asyncio.run(request())
    except Exception as error:
        return {
            "sdk_available": True,
            "authenticated": False,
            "status_message": str(error),
        }

def build_prompt(report, question, language):
    return (
        f"Reply in {LANGUAGE_NAMES[language]} using short, simple sentences. "
        "The user explicitly agreed to send this report summary to Copilot. "
        f"Category: {report['category']}. "
        f"Title: {report['title']}. "
        f"Description: {report['description']}. "
        f"Region: {report.get('region') or 'not provided'}. "
        f"Department: {report.get('department') or 'not provided'}. "
        f"City: {report['city'] or 'not provided'}. "
        f"Public area: {report['area'] or 'not provided'}. "
        "Any attached media was separately selected for sharing. Describe only "
        "what you can reliably interpret; if a media format is unsupported, say so. "
        f"User request: {question}"
    )


def run_copilot_assistant(report, question, language, attachments):
    try:
        from copilot import CopilotClient, RuntimeConnection
    except ImportError as error:
        raise CopilotIntegrationError(
            "Copilot n’est pas installé. Suivez les instructions du README."
        ) from error

    async def request():
        try:
            base_directory = Path(__file__).resolve().parent / "data" / "copilot"
            base_directory.mkdir(parents=True, exist_ok=True)
            runtime = RuntimeConnection.for_inprocess(base_directory=str(base_directory))
            async with CopilotClient(
                mode="empty",
                runtime=runtime,
                github={"use_logged_in_user": True},
            ) as client:
                async with await client.create_session(
                    model="auto",
                    tools={"available_tools": []},
                    system_message={"mode": "append", "content": SYSTEM_MESSAGE},
                    enable_config_discovery=False,
                    extensions={"enabled": False},
                ) as session:
                    response = await session.send_and_wait(
                        build_prompt(report, question, language),
                        attachments=attachments,
                        timeout=35,
                    )
        except TimeoutError as error:
            raise CopilotIntegrationError(
                "Copilot met trop de temps à répondre. Votre alerte reste enregistrée."
            ) from error
        except Exception as error:
            message = str(error)
            if "not authenticated" in message.lower() or "authentication info" in message.lower():
                raise CopilotIntegrationError(
                    "Copilot est installé mais cette session n’est pas authentifiée. "
                    "Connectez-vous à GitHub/Copilot sur cet ordinateur puis réessayez."
                ) from error
            raise CopilotIntegrationError(
                "Copilot est indisponible. Vérifiez votre connexion et votre session Copilot."
            ) from error

        answer = getattr(getattr(response, "data", None), "content", None)
        if not isinstance(answer, str) or not answer.strip():
            raise CopilotIntegrationError(
                "Copilot n’a pas donné de réponse. Votre alerte reste enregistrée."
            )
        return answer.strip()

    try:
        return asyncio.run(request())
    except CopilotIntegrationError:
        raise
    except RuntimeError as error:
        raise CopilotIntegrationError(
            "Le service Copilot ne peut pas démarrer dans ce contexte."
        ) from error
