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
            raise AuthenticationFailed("Token inválido")

        token = auth.split(" ")[1]

        try:

            payload = jwt.decode(
                token,
                settings.SECRET_KEY,
                algorithms=["HS256"]
            )

            usuario = Usuario.objects.get(id=payload["id"])

            return (usuario, None)

        except jwt.ExpiredSignatureError:
            raise AuthenticationFailed("Token expirado")

        except Exception:
            raise AuthenticationFailed("Token inválido")
        except Exception as e:
            print("ERROR JWT:", e)
            raise AuthenticationFailed(str(e))