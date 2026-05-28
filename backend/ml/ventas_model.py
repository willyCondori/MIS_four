import pandas as pd
import joblib
from sklearn.ensemble import RandomForestRegressor

from distribuidores.models import SellOut


def load_data():
    qs = SellOut.objects.all().values(
        "fecha",
        "cantidad_vendida",
        "producto_id",
        "distribuidor_id",
        "precio_venta_usd"
    )

    df = pd.DataFrame(qs)

    df["fecha"] = pd.to_datetime(df["fecha"])

    df["mes"] = df["fecha"].dt.month
    df["anio"] = df["fecha"].dt.year

    df = df.dropna()

    return df


def train_model():
    df = load_data()

    X = df[[
        "producto_id",
        "distribuidor_id",
        "precio_venta_usd",
        "mes",
        "anio"
    ]]

    y = df["cantidad_vendida"]

    model = RandomForestRegressor(
        n_estimators=200,
        random_state=42
    )

    model.fit(X, y)

    joblib.dump(model, "ml_model.pkl")

    return model