import logging
import httpx
from . import config

log = logging.getLogger("recycl")

def avisar_n8n(evento: str, dados: dict) -> None: 
    if not config.N8N_WEBHOOK_URL:
        log.warning("[n8n] N8N_WEBHOOK_URL não configurada: aviso não enviado.")
        return
    try:
        resposta = httpx.post(
            config.N8N_WEBHOOK_URL,
            json={"evento": evento, **dados},
            headers={"x-api-key": config.N8N_API_KEY},
            timeout=5,
        )
        if resposta.status_code >= 400:
            log.error("[n8n] Webhook respondeu %s", resposta.status_code)
    except httpx.HTTPError as erro:
        log.error("[n8n] Falha ao chamar o webhook: %s", erro)