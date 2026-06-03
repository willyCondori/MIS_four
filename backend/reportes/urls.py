from django.urls import path
from .views import (
    exportar_crm_excel,
    exportar_todo_excel,
    exportar_ventas_excel,
    exportar_productos_excel,
    exportar_paises_excel,
    exportar_exportaciones_excel,
    exportar_distribuidores_excel,
    exportar_sellout_excel,
    exportar_aranceles_excel,
)

urlpatterns = [
    # =========================
    # EXPORT COMPLETO
    # =========================
    path("excel/analisis/", exportar_todo_excel, name="excel_analisis"),

    # =========================
    # EXPORT INDIVIDUALES
    # =========================
    path("excel/ventas/", exportar_ventas_excel, name="excel_ventas"),
    path("excel/productos/", exportar_productos_excel, name="excel_productos"),
    path("excel/paises/", exportar_paises_excel, name="excel_paises"),
    path("excel/exportaciones/", exportar_exportaciones_excel, name="excel_exportaciones"),
    path("excel/distribuidores/", exportar_distribuidores_excel, name="excel_distribuidores"),
    path("excel/sellout/", exportar_sellout_excel, name="excel_sellout"),
    path("excel/aranceles/", exportar_aranceles_excel, name="excel_aranceles"),
    path("exportaciones/crm/", exportar_crm_excel, name="exportar-crm"),
]