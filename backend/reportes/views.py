from django.http import HttpResponse
from openpyxl import Workbook
from openpyxl.styles import Font

from comercial.models import VentaHistorica
from productos.models import Producto
from geografico.models import PaisDestino
from operaciones_logisticas.models import Exportacion
from distribuidores.models import Distribuidor, SellOut
from base_aduanera.models import Arancel
from crm.models import OportunidadDistribuidor


# =========================================================
# HELPERS
# =========================================================

def aplicar_estilos(sheet):

    for cell in sheet[1]:
        cell.font = Font(bold=True)

    for column_cells in sheet.columns:
        length = max(len(str(cell.value or "")) for cell in column_cells)
        sheet.column_dimensions[column_cells[0].column_letter].width = length + 5


def generar_response_excel(wb, nombre_archivo):

    response = HttpResponse(
        content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    )

    response["Content-Disposition"] = (
        f'attachment; filename="{nombre_archivo}"'
    )

    wb.save(response)

    return response


# =========================================================
# HOJA VENTAS
# =========================================================

def hoja_ventas(ws):

    headers = [
        "ID",
        "Fecha Venta",
        "Cantidad",
        "Precio Unitario USD",
        "Total Venta USD",
        "Canal Venta",
        "Producto",
        "Distribuidor",
    ]

    ws.append(headers)

    ventas = VentaHistorica.objects.select_related(
        "producto",
        "distribuidor"
    )

    for venta in ventas:
        ws.append([
            str(venta.id) if venta.id else "",
            venta.fecha_venta.strftime("%Y-%m-%d")
            if venta.fecha_venta else "",

            int(venta.cantidad_unidades)
            if venta.cantidad_unidades else 0,

            float(venta.precio_unitario_usd)
            if venta.precio_unitario_usd else 0,

            float(venta.total_venta_usd)
            if venta.total_venta_usd else 0,

            str(venta.canal_venta)
            if venta.canal_venta else "",

            str(venta.producto.nombre)
            if venta.producto else "",

            str(venta.distribuidor.razon_social)
            if venta.distribuidor else "",
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA PRODUCTOS
# =========================================================

def hoja_productos(ws):

    headers = [
        "Codigo Interno",
        "Nombre",
        "Categoria",
        "Subcategoria",
        "Unidad Medida",
        "Precio",
        "Codigo HS",
        "Activo",
    ]

    ws.append(headers)

    productos = Producto.objects.all()

    for p in productos:
        ws.append([
            p.codigo_interno,
            p.nombre,
            p.categoria,
            p.subcategoria,
            p.unidad_medida,

            float(p.precio)
            if p.precio else 0,

            p.codigo_hs,
            p.activo,
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA PAISES
# =========================================================

def hoja_paises(ws):

    headers = [
        "Nombre",
        "ISO2",
        "ISO3",
        "Region",
        "Moneda",
        "Idioma",
        "Acuerdo Comercial",
    ]

    ws.append(headers)

    paises = PaisDestino.objects.all()

    for pais in paises:
        ws.append([
            pais.nombre,
            pais.codigo_iso2,
            pais.codigo_iso3,
            pais.region,
            pais.moneda_nombre,
            pais.idioma_oficial,
            pais.acuerdo_comercial,
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA EXPORTACIONES
# =========================================================

def hoja_exportaciones(ws):

    headers = [
        "Numero Exportacion",
        "Fecha Embarque",
        "Pais Destino",
        "Incoterm",
        "Via Transporte",
        "Valor FOB",
        "Valor CIF",
        "Estado",
    ]

    ws.append(headers)

    exportaciones = Exportacion.objects.select_related(
        "pais_destino"
    )

    for e in exportaciones:
        ws.append([
            e.numero_exportacion,

            e.fecha_embarque.strftime("%Y-%m-%d")
            if e.fecha_embarque else "",

            e.pais_destino.nombre
            if e.pais_destino else "",

            e.incoterm,
            e.via_transporte,

            float(e.valor_fob_usd)
            if e.valor_fob_usd else 0,

            float(e.valor_cif_usd)
            if e.valor_cif_usd else 0,

            e.estado,
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA DISTRIBUIDORES
# =========================================================

def hoja_distribuidores(ws):

    headers = [
        "Razon Social",
        "Nombre Comercial",
        "Ciudad",
        "Pais",
        "Canal",
        "Activo",
    ]

    ws.append(headers)

    distribuidores = Distribuidor.objects.select_related("pais")

    for d in distribuidores:
        ws.append([
            d.razon_social,
            d.nombre_comercial,
            d.ciudad,

            d.pais.nombre
            if d.pais else "",

            d.canal,
            d.activo,
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA SELLOUT
# =========================================================

def hoja_sellout(ws):

    headers = [
        "Fecha",
        "Cantidad Vendida",
        "Precio USD",
        "Canal Venta",
        "Producto",
        "Distribuidor",
    ]

    ws.append(headers)

    sellouts = SellOut.objects.select_related(
        "producto",
        "distribuidor"
    )

    for s in sellouts:
        ws.append([

            s.fecha.strftime("%Y-%m-%d")
            if s.fecha else "",

            float(s.cantidad_vendida)
            if s.cantidad_vendida else 0,

            float(s.precio_venta_usd)
            if s.precio_venta_usd else 0,

            s.canal_venta,

            s.producto.nombre
            if s.producto else "",

            s.distribuidor.razon_social
            if s.distribuidor else "",
        ])

    aplicar_estilos(ws)


# =========================================================
# HOJA ARANCELES
# =========================================================

def hoja_aranceles(ws):

    headers = [
        "Codigo HS",
        "Descripcion",
        "Pais Destino",
        "Arancel Ad Valorem",
        "IVA Importacion",
        "Acuerdo Preferencia",
    ]

    ws.append(headers)

    aranceles = Arancel.objects.select_related(
        "pais_destino"
    )

    for a in aranceles:
        ws.append([
            a.codigo_hs,
            a.descripcion_partida,

            a.pais_destino.nombre
            if a.pais_destino else "",

            float(a.arancel_ad_valorem)
            if a.arancel_ad_valorem else 0,

            float(a.iva_importacion)
            if a.iva_importacion else 0,

            a.acuerdo_preferencia,
        ])

    aplicar_estilos(ws)

# =========================================================
# HOJA CRM
# =========================================================

def hoja_crm(ws):

    headers = [
        "ID",
        "Distribuidor",
        "Titulo",
        "Descripcion",
        "Estado",
        "Monto Estimado",
        "Fecha Cierre Estimada",
        "Fecha Creacion",
        "Fecha Actualizacion",
    ]

    ws.append(headers)

    oportunidades = OportunidadDistribuidor.objects.select_related(
        "distribuidor"
    )

    for o in oportunidades:

        ws.append([
            str(o.id),

            o.distribuidor.razon_social
            if o.distribuidor else "",

            o.titulo,

            o.descripcion or "",

            o.get_estado_display(),

            float(o.monto_estimado)
            if o.monto_estimado else 0,

            o.fecha_cierre_estimada.strftime("%Y-%m-%d")
            if o.fecha_cierre_estimada else "",

            o.created_at.strftime("%Y-%m-%d %H:%M")
            if o.created_at else "",

            o.updated_at.strftime("%Y-%m-%d %H:%M")
            if o.updated_at else "",
        ])

    aplicar_estilos(ws)

# =========================================================
# EXPORTAR TODO
# =========================================================

def exportar_todo_excel(request):

    wb = Workbook()

    # =====================================================
    # VENTAS
    # =====================================================
    ws1 = wb.active
    ws1.title = "Ventas_Historicas"
    hoja_ventas(ws1)

    # =====================================================
    # PRODUCTOS
    # =====================================================
    ws2 = wb.create_sheet(title="Productos")
    hoja_productos(ws2)

    # =====================================================
    # PAISES
    # =====================================================
    ws3 = wb.create_sheet(title="Paises_Destino")
    hoja_paises(ws3)

    # =====================================================
    # EXPORTACIONES
    # =====================================================
    ws4 = wb.create_sheet(title="Exportaciones")
    hoja_exportaciones(ws4)

    # =====================================================
    # DISTRIBUIDORES
    # =====================================================
    ws5 = wb.create_sheet(title="Distribuidores")
    hoja_distribuidores(ws5)

    # =====================================================
    # SELLOUT
    # =====================================================
    ws6 = wb.create_sheet(title="SellOut")
    hoja_sellout(ws6)

    # =====================================================
    # ARANCELES
    # =====================================================
    ws7 = wb.create_sheet(title="Aranceles")
    hoja_aranceles(ws7)
    
    ws8 = wb.create_sheet(title="CRM")
    hoja_crm(ws8)

    return generar_response_excel(
        wb,
        "crm_completo.xlsx"
    )



# =========================================================
# EXPORTAR SOLO VENTAS
# =========================================================

def exportar_ventas_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Ventas_Historicas"

    hoja_ventas(ws)

    return generar_response_excel(
        wb,
        "ventas.xlsx"
    )


# =========================================================
# EXPORTAR SOLO PRODUCTOS
# =========================================================

def exportar_productos_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Productos"

    hoja_productos(ws)

    return generar_response_excel(
        wb,
        "productos.xlsx"
    )


# =========================================================
# EXPORTAR SOLO PAISES
# =========================================================

def exportar_paises_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Paises"

    hoja_paises(ws)

    return generar_response_excel(
        wb,
        "paises.xlsx"
    )


# =========================================================
# EXPORTAR SOLO EXPORTACIONES
# =========================================================

def exportar_exportaciones_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Exportaciones"

    hoja_exportaciones(ws)

    return generar_response_excel(
        wb,
        "exportaciones.xlsx"
    )


# =========================================================
# EXPORTAR SOLO DISTRIBUIDORES
# =========================================================

def exportar_distribuidores_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Distribuidores"

    hoja_distribuidores(ws)

    return generar_response_excel(
        wb,
        "distribuidores.xlsx"
    )


# =========================================================
# EXPORTAR SOLO SELLOUT
# =========================================================

def exportar_sellout_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "SellOut"

    hoja_sellout(ws)

    return generar_response_excel(
        wb,
        "sellout.xlsx"
    )


# =========================================================
# EXPORTAR SOLO ARANCELES
# =========================================================

def exportar_aranceles_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "Aranceles"

    hoja_aranceles(ws)

    return generar_response_excel(
        wb,
        "aranceles.xlsx"
    )

# =========================================================
# EXPORTAR SOLO CRM
# =========================================================

def exportar_crm_excel(request):

    wb = Workbook()

    ws = wb.active
    ws.title = "CRM"

    hoja_crm(ws)

    return generar_response_excel(
        wb,
        "crm.xlsx"
    )