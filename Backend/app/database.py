import os
from pathlib import Path
from typing import Generator
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

_FALLBACK_POSTGRES_URL = (
    "postgresql+psycopg://postgres:SUA_SENHA_AQUI@localhost:5432/postgres"
)


def _preparar_url_postgres(raw_url: str) -> tuple[str, dict]:
    url = (raw_url or "").strip()
    if not url:
        url = _FALLBACK_POSTGRES_URL

    if url.startswith("postgres://"):
        url = "postgresql+psycopg://" + url[len("postgres://") :]
    elif (
        url.startswith("postgresql://")
        and "+psycopg" not in url
        and "+psycopg2" not in url
    ):
        url = "postgresql+psycopg://" + url[len("postgresql://") :]

    partes = urlsplit(url)
    query_params = dict(parse_qsl(partes.query, keep_blank_values=True))

    connect_args: dict = {}
    sslmode = query_params.get("sslmode")

    # Exige SSL em conexões remotas (como Supabase / Render), sem quebrar localhost
    eh_local = partes.hostname in {"localhost", "127.0.0.1", "::1", None}
    if not eh_local and not sslmode:
        query_params["sslmode"] = "require"
        connect_args["sslmode"] = "require"
    elif sslmode:
        connect_args["sslmode"] = sslmode

    nova_query = urlencode(query_params)
    url_final = urlunsplit(
        (partes.scheme, partes.netloc, partes.path, nova_query, partes.fragment)
    )
    return url_final, connect_args


DATABASE_URL, _CONNECT_ARGS = _preparar_url_postgres(
    os.getenv("DATABASE_URL", _FALLBACK_POSTGRES_URL)
)

engine = create_engine(
    DATABASE_URL,
    connect_args=_CONNECT_ARGS,
    pool_pre_ping=True,
    pool_recycle=1800,
    echo=False,
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()


def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()