from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Rol


@api_view(['GET'])
def listar_roles(request):
    roles = Rol.objects.all()

    data = [
        {
            "id": str(r.id),
            "rol": r.rol
        }
        for r in roles
    ]

    return Response(data)


@api_view(['POST'])
def crear_rol(request):
    rol = request.data.get('rol')

    if not rol:
        return Response(
            {"error": "El nombre del rol es obligatorio"},
            status=status.HTTP_400_BAD_REQUEST
        )

    nuevo_rol = Rol.objects.create(
        rol=rol
    )

    return Response({
        "mensaje": "Rol creado correctamente",
        "id": str(nuevo_rol.id)
    })