import time
from collections import defaultdict, deque
from threading import Lock

from fastapi import HTTPException, Request

def limitar(maximo: int, janela_segundos: int, mensagem: str):
    """Limite simples por IP, guardado na memória. Uso: dependencies=[Depends(limitar(...))]"""
    registros: dict[str, deque] = defaultdict(deque)
    trava = Lock()

    def verificar(request: Request) -> None:
        ip = request.client.host if request.client else "desconhecido"
        agora = time.monotonic()
        with trava:
            fila = registros[ip]
            while fila and agora - fila[0] > janela_segundos:
                fila.popleft()
            if len(fila) >= maximo:
                raise HTTPException(status_code=429, detail=mensagem)
            fila.append(agora)

    return verificar