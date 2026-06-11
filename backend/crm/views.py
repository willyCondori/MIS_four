from rest_framework import viewsets
from .models import OportunidadDistribuidor
from .serializers import OportunidadDistribuidorSerializer
from rest_framework.permissions import IsAuthenticated
from usuarios.permissions import EsAdministrador

class OportunidadDistribuidorViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated, EsAdministrador]

    queryset = OportunidadDistribuidor.objects.select_related(
        "distribuidor"
    ).all()

    serializer_class = OportunidadDistribuidorSerializer