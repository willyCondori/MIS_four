from rest_framework import viewsets
from .models import OportunidadDistribuidor
from .serializers import OportunidadDistribuidorSerializer


class OportunidadDistribuidorViewSet(viewsets.ModelViewSet):

    queryset = OportunidadDistribuidor.objects.select_related(
        "distribuidor"
    ).all()

    serializer_class = OportunidadDistribuidorSerializer