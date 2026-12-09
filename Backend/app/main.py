import logging
import os

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy import text
from starlette.exceptions import HTTPException as StarletteHTTPException

from . import config, models
from .database import Base, SessionLocal, engine
from .routers import artigos, assistente, coletas, ecopontos, newsletter


logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
log = logging.getLogger("recycl")

app = FastAPI(title="RECYCL-AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=config.FRONTEND_URLS,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "X-API-Key", "Authorization"],
)


@app.on_event("startup")
def iniciar_banco():
    try:
        Base.metadata.create_all(bind=engine)
        with SessionLocal() as db:
            db.execute(text("SELECT 1"))
        log.info("Conectado ao PostgreSQL (Supabase) com sucesso.")
    except Exception as e:
        log.error(f"Falha ao conectar no PostgreSQL (Supabase): {e}")


@app.get("/")
def raiz():
    return {"servico": "RECYCL-AI", "status": "ok"}


@app.get("/api/saude")
def saude():
    banco_ok = False
    try:
        with SessionLocal() as db:
            db.execute(text("SELECT 1"))
            banco_ok = True
    except Exception:
        banco_ok = False
    return {"ok": True, "banco": banco_ok}


app.include_router(assistente.router)
app.include_router(ecopontos.router)
app.include_router(coletas.router)
app.include_router(newsletter.router)
app.include_router(artigos.router)


@app.exception_handler(StarletteHTTPException)
async def erro_http(request: Request, erro: StarletteHTTPException):
    return JSONResponse(status_code=erro.status_code, content={"erro": erro.detail})


@app.exception_handler(RequestValidationError)
async def erro_validacao(request: Request, erro: RequestValidationError):
    return JSONResponse(status_code=400, content={"erro": "Dados inválidos."})


if not config.GEMINI_API_KEY:
    log.warning("GEMINI_API_KEY vazia (o Recy não vai responder).")

if not config.N8N_WEBHOOK_URL:
    log.warning("N8N_WEBHOOK_URL vazia (as boas-vindas não serão disparadas).")

if not config.N8N_API_KEY:
    log.warning("N8N_API_KEY vazia (a rota de inscritos do n8n não estará protegida).")


if __name__ == "__main__":
    import uvicorn

    porta = int(os.getenv("PORT", getattr(config, "PORTA", 8000)))
    host = "0.0.0.0" if os.getenv("RENDER") else "0.0.0.0"
    uvicorn.run("app.main:app", host=host, port=porta, reload=False)