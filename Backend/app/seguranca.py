import hmac
from fastapi import Header, HTTPException
from . import config

def exigir_chave_do_n8n(x_api_key: str = Header(default="")) -> None:
    if not config.N8N_API_KEY:
        raise HTTPException(status_code=500, detail="N8N_API_KEY não configurada no servidor.")

    if not hmac.compare_digest(x_api_key.encode(), config.N8N_API_KEY.encode()):
        raise HTTPException(status_code=401, detail="Não autorizado.")