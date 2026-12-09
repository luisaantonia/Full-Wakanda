import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

PASTA_DADOS = Path(__file__).resolve().parent / "data"


def _lista(valor: str) -> list[str]:
    return [item.strip() for item in valor.split(",") if item.strip()]


_origens_padrao = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

_origens_env = _lista(
    os.getenv("FRONTEND_URLS") or os.getenv("FRONTEND_URL") or ""
)

PORTA = int(os.getenv("PORT", "8000"))
FRONTEND_URLS = list(dict.fromkeys(_origens_env + _origens_padrao))
PUBLIC_API_URL = os.getenv("PUBLIC_API_URL", f"http://127.0.0.1:{PORTA}")

DATABASE_URL = os.getenv("DATABASE_URL", "")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")

N8N_WEBHOOK_URL = os.getenv("N8N_WEBHOOK_URL", "")
N8N_API_KEY = os.getenv("N8N_API_KEY", "")