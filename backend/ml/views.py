import os
import joblib
import pandas as pd

from rest_framework.decorators import api_view
from rest_framework.response import Response

from comercial.models import VentaHistorica
from .ventas_model import train_model

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "ml_model.pkl")


# =====================
# TRAIN
# =====================
@api_view(["POST"])
def train_model_view(request):
    try:
        train_model()
        return Response({"message": "Modelo entrenado correctamente"})
    except Exception as e:
        return Response({"error": str(e)}, status=500)


# =====================
# PREDICCIÓN (por año/mes)
# =====================
@api_view(["POST"])
def predict_ventas(request):

    if not os.path.exists(MODEL_PATH):
        return Response({"error": "Modelo no entrenado"}, status=400)

    data = request.data

    required = ["producto_id", "distribuidor_id", "precio", "anio_inicio", "anio_fin"]

    for r in required:
        if r not in data:
            return Response({"error": f"Falta campo: {r}"}, status=400)

    model = joblib.load(MODEL_PATH)

    predicciones = []

    for anio in range(int(data["anio_inicio"]), int(data["anio_fin"]) + 1):
        for mes in range(1, 13):

            X = pd.DataFrame([{
                "producto_id": data["producto_id"],
                "distribuidor_id": data["distribuidor_id"],
                "precio_unitario_usd": data["precio"],
                "mes": mes,
                "anio": anio
            }])

            pred = model.predict(X)[0]

            predicciones.append({
                "anio": anio,
                "mes": mes,
                "ventas": float(pred)
            })

    return Response({"predicciones": predicciones})


# =====================
# 📊 DASHBOARD (LO QUE QUIERES PARA GRÁFICOS)
# =====================
@api_view(["GET"])
def dashboard_report(request):

    qs = VentaHistorica.objects.all()

    df = pd.DataFrame(list(qs.values(
        "fecha_venta",
        "cantidad_unidades",
        "producto__nombre",
        "distribuidor__pais__nombre"
    )))

    df["fecha_venta"] = pd.to_datetime(df["fecha_venta"])
    df["anio"] = df["fecha_venta"].dt.year

    # 1. ventas por año
    ventas_por_anio = df.groupby("anio")["cantidad_unidades"].sum().reset_index()

    # 2. total ventas por año (dinero)
    df["total"] = df["cantidad_unidades"] * 1
    total_por_anio = df.groupby("anio")["total"].sum().reset_index()

    # 3. productos más vendidos
    top_productos = df.groupby("producto__nombre")["cantidad_unidades"].sum() \
        .sort_values(ascending=False).head(10).reset_index()

    # 4. países top
    top_paises = df.groupby("distribuidor__pais__nombre")["cantidad_unidades"].sum() \
        .sort_values(ascending=False).head(10).reset_index()

    return Response({
        "ventas_por_anio": ventas_por_anio.to_dict(orient="records"),
        "total_por_anio": total_por_anio.to_dict(orient="records"),
        "top_productos": top_productos.to_dict(orient="records"),
        "top_paises": top_paises.to_dict(orient="records"),
    })

@api_view(["POST"])
def predict_top_productos(request):

    model = joblib.load(MODEL_PATH)

    anio = request.data.get("anio")
    mes = request.data.get("mes")

    productos = [1, 2, 3, 4, 5]  # o query real Productos.objects.all()

    resultados = []

    for p in productos:
        X = pd.DataFrame([{
            "producto_id": p,
            "distribuidor_id": 1,
            "precio_unitario_usd": 10,
            "mes": mes,
            "anio": anio
        }])

        pred = model.predict(X)[0]

        resultados.append({
            "producto_id": p,
            "ventas_estimadas": float(pred)
        })

    resultados = sorted(resultados, key=lambda x: x["ventas_estimadas"], reverse=True)

    return Response(resultados)