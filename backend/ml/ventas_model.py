import os
import joblib
import pandas as pd

from sklearn.ensemble import RandomForestRegressor
from comercial.models import VentaHistorica

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
MODEL_PATH = os.path.join(BASE_DIR, "ml_model.pkl")


def load_data():
    qs = VentaHistorica.objects.all().values(
        "fecha_venta",
        "cantidad_unidades",
        "producto_id",
        "distribuidor_id",
        "precio_unitario_usd"
    )

    df = pd.DataFrame(qs)

    if df.empty:
        return df

    df["fecha_venta"] = pd.to_datetime(df["fecha_venta"])
    df["mes"] = df["fecha_venta"].dt.month
    df["anio"] = df["fecha_venta"].dt.year

    return df


def train_model():
    df = load_data()

    if df.empty:
        raise ValueError("No hay datos para entrenar")

    X = df[[
        "producto_id",
        "distribuidor_id",
        "precio_unitario_usd",
        "mes",
        "anio"
    ]]

    y = df["cantidad_unidades"]

    model = RandomForestRegressor(
        n_estimators=200,
        random_state=42
    )

    model.fit(X, y)

    joblib.dump(model, MODEL_PATH)

    return model