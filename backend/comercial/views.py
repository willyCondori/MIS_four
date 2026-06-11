from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.http import JsonResponse
from django.db.models import Sum, Value, FloatField, DecimalField
from django.db.models.functions import Coalesce

from .serializers import VentaHistoricaReadSerializer, VentaHistoricaWriteSerializer
from .models import VentaHistorica
from geografico.models import PaisDestino

from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Campania
from .serializers import CampaniaSerializer
from usuarios.permissions import EsAdministrador

# =========================
# VIEWSET PRINCIPAL
# =========================
class VentaHistoricaViewSet(viewsets.ModelViewSet):
    permission_classes = [AllowAny]

    def get_queryset(self):
        return VentaHistorica.objects.select_related(
            'producto',
            'distribuidor'
        ).order_by('-fecha_venta')

    def get_serializer_class(self):
        if self.action in ['list', 'retrieve']:
            return VentaHistoricaReadSerializer
        return VentaHistoricaWriteSerializer


# =========================
# REPORTE POR PAÍS
# =========================

def reporte_ventas_por_pais(request):

    paises = PaisDestino.objects.annotate(
        total_vendido=Coalesce(
            Sum('distribuidores__ventas__total_venta_usd'),
            Value(0),
            output_field=FloatField()
        )
    ).values('id', 'nombre', 'total_vendido')

    return JsonResponse(list(paises), safe=False)


@api_view(["GET"])
def listar_campanias(request):
    campanias = Campania.objects.all().order_by("-creado_en")
    serializer = CampaniaSerializer(campanias, many=True)
    return Response(serializer.data)


@api_view(["POST"])
def crear_campania(request):
    serializer = CampaniaSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)
    return Response(serializer.errors, status=400)

@api_view(["GET"])
@permission_classes([
    IsAuthenticated,
    EsAdministrador
])
def reporte_campanias(request):

    data = []

    for c in Campania.objects.all():

        total_ventas = VentaHistorica.objects.filter(
            fecha_venta__range=[c.fecha_inicio, c.fecha_fin]
        ).aggregate(
            total=Coalesce(
                Sum("total_venta_usd"),
                Value(0),
                output_field=DecimalField()
            )
        )["total"]

        ventas = float(total_ventas)
        objetivo = float(c.objetivo_ventas or 0)

        data.append({
            "id": c.id,
            "nombre": c.nombre,
            "objetivo_ventas": objetivo,
            "ventas_reales": float(total_ventas or 0),
            "diferencia": ventas - objetivo,
            "cumplido": ventas >= objetivo
        })

    return Response(data)