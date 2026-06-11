from django.contrib.auth.hashers import check_password

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.contrib.auth.hashers import check_password

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Usuario
import jwt
from datetime import datetime, timedelta
from django.conf import settings
from .jwt_utils import (
    generar_access_token,
    generar_refresh_token
)

from .models import Usuario
from rol.models import Rol

@api_view(['POST'])
def crear_usuario(request):

    try:
        rol = Rol.objects.get(id=request.data.get('rol_id'))

        usuario = Usuario.objects.create(
            rol=rol,
            nombre=request.data.get('nombre'),
            apellido_paterno=request.data.get('apellido_paterno'),
            apellido_materno=request.data.get('apellido_materno'),
            numero_contacto=request.data.get('numero_contacto'),
            email=request.data.get('email'),
            password=request.data.get('password')
        )

        return Response({
            "mensaje": "Usuario creado correctamente",
            "id": str(usuario.id)
        })

    except Rol.DoesNotExist:
        return Response(
            {"error": "Rol no existe"},
            status=status.HTTP_404_NOT_FOUND
        )
    
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def listar_usuarios(request):

    usuarios = Usuario.objects.select_related('rol').all()

    data = []

    for u in usuarios:
        data.append({
            "id": str(u.id),
            "nombre": u.nombre,
            "apellido_paterno": u.apellido_paterno,
            "apellido_materno": u.apellido_materno,
            "numero_contacto": u.numero_contacto,
            "email": u.email,
            "activo": u.activo,
            "rol": {
                "id": str(u.rol.id),
                "rol": u.rol.rol
            }
        })

    return Response(data)    

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def perfil(request):

    usuario = request.user

    return Response({
        "id": str(usuario.id),
        "nombre": usuario.nombre,
        "email": usuario.email
    })



@api_view(["POST"])
def login(request):

    email = request.data.get("email")
    password = request.data.get("password")

    try:
        usuario = Usuario.objects.select_related("rol").get(email=email)

        if not check_password(password, usuario.password):
            return Response(
                {"error": "Credenciales incorrectas"},
                status=401
            )

        access = generar_access_token(usuario)
        refresh = generar_refresh_token(usuario)

        return Response({
            "access": access,
            "refresh": refresh,
            "usuario": {
                "id": str(usuario.id),
                "nombre": usuario.nombre,
                "apellido_paterno": usuario.apellido_paterno,
                "apellido_materno": usuario.apellido_materno,
                "email": usuario.email,
                "rol": {
                    "id": str(usuario.rol.id),
                    "rol": usuario.rol.rol
                }
            }
        })

    except Usuario.DoesNotExist:
        return Response(
            {"error": "Usuario no encontrado"},
            status=404
        )
    


@api_view(["POST"])
def refresh_token(request):

    refresh = request.data.get("refresh")

    if not refresh:
        return Response(
            {"error": "Refresh token requerido"},
            status=400
        )

    try:
        payload = jwt.decode(
            refresh,
            settings.SECRET_KEY,
            algorithms=["HS256"]
        )

        if payload.get("tipo") != "refresh":
            return Response(
                {"error": "Token inválido"},
                status=401
            )

        usuario = Usuario.objects.get(id=payload["id"])

        nuevo_access = generar_access_token(usuario)

        return Response({
            "access": nuevo_access
        })

    except jwt.ExpiredSignatureError:
        return Response(
            {"error": "Refresh expirado"},
            status=401
        )

    except Exception:
        return Response(
            {"error": "Token inválido"},
            status=401
        )