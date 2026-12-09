import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")

PASTA_DADOS = Path(__file__).resolve().parent / "data"


def _lista(valor: str) -> list[str]:
    return [item.strip() for item in valor.split(",") if item.strip()]


def _normalizar_url_postgres(url: str) -> str:
    valor = (url or "").strip()
    if valor.startswith("postgres://"):
        valor = "postgresql+psycopg://" + valor[len("postgres://") :]
    elif valor.startswith("postgresql://") and "+psycopg" not in valor and "+psycopg2" not in valor:
        valor = "postgresql+psycopg://" + valor[len("postgresql://") :]
    return valor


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

_url_render = os.getenv("RENDER_EXTERNAL_URL", "").strip()
PUBLIC_API_URL = (
    os.getenv("PUBLIC_API_URL", "").strip()
    or _url_render
    or f"http://127.0.0.1:{PORTA}"
)

_raw_database_url = os.getenv("DATABASE_URL", "").strip()
DATABASE_URL = _normalizar_url_postgres(_raw_database_url)

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash").strip()

N8N_WEBHOOK_URL = os.getenv("N8N_WEBHOOK_URL", "").strip()
N8N_API_KEY = os.getenv("N8N_API_KEY", "").strip()