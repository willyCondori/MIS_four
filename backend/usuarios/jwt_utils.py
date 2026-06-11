import jwt
from datetime import datetime, timedelta
from django.conf import settings


def generar_access_token(usuario):
    payload = {
        "id": str(usuario.id),
        "email": usuario.email,
        "tipo": "access",
        "exp": datetime.utcnow() + timedelta(hours=2),
        "iat": datetime.utcnow(),
    }

    return jwt.encode(
        payload,
        settings.SECRET_KEY,
        algorithm="HS256"
    )


def generar_refresh_token(usuario):
    payload = {
        "id": str(usuario.id),
        "tipo": "refresh",
        "exp": datetime.utcnow() + timedelta(days=7),
        "iat": datetime.utcnow(),
    }

    return jwt.encode(
        payload,
        settings.SECRET_KEY,
        algorithm="HS256"
    )