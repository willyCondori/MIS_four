from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import VentaHistoricaViewSet, detalle_campania, reporte_campanias, reporte_ventas_por_pais
from .views import listar_campanias, crear_campania

router = DefaultRouter()
router.register(r'ventas', VentaHistoricaViewSet, basename='ventahistorica')

urlpatterns = [
    path('', include(router.urls)),
    path('reporte-ventas/', reporte_ventas_por_pais),
    path("campanias/", listar_campanias),
    path("campanias/crear/", crear_campania),
    path('campanias/reporte/', reporte_campanias),
    path('campanias/<int:pk>/estadisticas/', detalle_campania, name='detalle-campania'),
]