import jwt
from django.conf import settings
from rest_framework.authentication import BaseAuthentication
from rest_framework.exceptions import AuthenticationFailed

from .models import Usuario


class JWTAuthentication(BaseAuthentication):

    def authenticate(self, request):

        auth = request.headers.get("Authorization")

        if not auth:
            return None

        if not auth.startswith("Bearer "):
            raise AuthenticationFailed("Formato de token inválido")

        token = auth.split(" ")[1]

        try:
            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=["HS256"]
            )

            usuario = Usuario.objects.get(id=payload["id"])

        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed("Token expirado")

        except jwt.InvalidTokenError:
            raise AuthenticationFailed("Token inválido")

        except Usuario.DoesNotExist:
            raise AuthenticationFailed("Usuario no existe")

        return (usuario, None)