import joblib
import pandas as pd
from rest_framework.decorators import api_view
from rest_framework.response import Response

model = joblib.load("ml_model.pkl")


@api_view(["POST"])
def predict_ventas(request):
    data = request.data

    X = pd.DataFrame([{
        "producto_id": data["producto_id"],
        "distribuidor_id": data["distribuidor_id"],
        "precio_venta_usd": data["precio"],
        "mes": data["mes"],
        "anio": data["anio"],
    }])

    pred = model.predict(X)[0]

    return Response({
        "prediccion_ventas": float(pred)
    })