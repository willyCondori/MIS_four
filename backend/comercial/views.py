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
from datetime import date
from rest_framework.permissions import IsAuthenticated
from usuarios.permissions import EsAdministrador

# =========================
# VIEWSET PRINCIPAL
# =========================
class VentaHistoricaViewSet(viewsets.ModelViewSet):
    permission_classes = [IsAuthenticated]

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
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def reporte_ventas_por_pais(request):
    paises = PaisDestino.objects.annotate(
        total_vendido=Coalesce(
            Sum('distribuidores__ventas__total_venta_usd'),
            Value(0),
            output_field=FloatField()
        )
    ).filter(total_vendido__gt=0).values('id', 'nombre', 'total_vendido').order_by('-total_vendido') # Opcional: ordena de mayor a menor ventas

    return JsonResponse(list(paises), safe=False)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def listar_campanias(request):
    campanias = Campania.objects.all().order_by("-creado_en")
    serializer = CampaniaSerializer(campanias, many=True)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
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

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def detalle_campania(request, pk):

    campania = Campania.objects.get(pk=pk)

    total_ventas = VentaHistorica.objects.filter(
        fecha_venta__range=[
            campania.fecha_inicio,
            campania.fecha_fin
        ]
    ).aggregate(
        total=Coalesce(
            Sum("total_venta_usd"),
            Value(0),
            output_field=DecimalField()
        )
    )["total"]

    ventas = float(total_ventas)
    objetivo = float(campania.objetivo_ventas)

    porcentaje = 0

    if objetivo > 0:
        porcentaje = round(
            (ventas / objetivo) * 100,
            2
        )

    diferencia = ventas - objetivo

    hoy = date.today()

    finalizada = hoy > campania.fecha_fin

    # ==================================================
    # ANALISIS AUTOMATICO
    # ==================================================

    factores = []
    acciones = []
    conclusion = ""

    if ventas >= objetivo:

        conclusion = (
            "La campaña alcanzó o superó el objetivo comercial establecido."
        )

        factores = [
            "Cumplimiento satisfactorio de metas.",
            "Buen desempeño comercial.",
            "Uso eficiente del presupuesto.",
            "Estrategia comercial efectiva."
        ]

        acciones = [
            "Replicar la estrategia en futuras campañas.",
            "Incrementar el presupuesto de campañas exitosas.",
            "Identificar productos con mayor demanda.",
            "Mantener seguimiento a clientes captados.",
            "Crear campañas similares en nuevos mercados."
        ]

    else:

        faltante = objetivo - ventas

        # -------------------------
        # FACTORES DETECTADOS
        # -------------------------

        if porcentaje < 30:
            factores.append(
                "Nivel de ventas muy por debajo del objetivo."
            )

        elif porcentaje < 60:
            factores.append(
                "Cumplimiento parcial del objetivo comercial."
            )

        elif porcentaje < 90:
            factores.append(
                "La campaña estuvo cerca de la meta establecida."
            )

        if finalizada:
            factores.append(
                "La campaña concluyó antes de alcanzar el objetivo."
            )

        if campania.presupuesto and float(campania.presupuesto) < objetivo * 0.05:
            factores.append(
                "Presupuesto limitado respecto a la meta comercial."
            )

        factores.append(
            "La captación o conversión de clientes fue menor a la esperada."
        )

        # -------------------------
        # PLAN DE ACCION
        # -------------------------

        acciones.append(
            f"Generar ${faltante:,.2f} adicionales para alcanzar la meta."
        )

        acciones.append(
            "Crear una nueva campaña orientada a recuperar el monto faltante."
        )

        acciones.append(
            "Incrementar la inversión en publicidad digital."
        )

        acciones.append(
            "Realizar promociones y descuentos temporales."
        )

        acciones.append(
            "Fortalecer la red de distribuidores estratégicos."
        )

        acciones.append(
            "Reactivar clientes que no concretaron compras."
        )

        acciones.append(
            "Impulsar los productos con menor volumen de ventas."
        )

        acciones.append(
            "Evaluar la ampliación del período de campaña."
        )

        acciones.append(
            "Analizar el canal comercial con mejor conversión."
        )

        conclusion = (
            f"La campaña no alcanzó la meta. "
            f"Se requieren ${faltante:,.2f} adicionales "
            f"para cumplir el objetivo establecido."
        )

    return Response({
        "id": campania.id,
        "nombre": campania.nombre,

        "objetivo": objetivo,
        "ventas_reales": ventas,
        "diferencia": diferencia,

        "cumplido": ventas >= objetivo,
        "porcentaje_cumplimiento": porcentaje,

        "presupuesto": float(campania.presupuesto or 0),

        "fecha_inicio": campania.fecha_inicio,
        "fecha_fin": campania.fecha_fin,

        # KPI adicionales
        "finalizada": finalizada,
        "objetivo_recuperacion": max(0, objetivo - ventas),

        # Inteligencia de negocio
        "factores": factores,
        "acciones_recomendadas": acciones,
        "conclusion": conclusion
    })