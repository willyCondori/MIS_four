from django.urls import path
from .views import (
    train_model_view,
    predict_ventas,
    dashboard_report,
    predict_top_productos
)

urlpatterns = [
    path("train/ventas/", train_model_view, name="train_model"),
    path("predict/ventas/", predict_ventas, name="predict_ventas"),
    path("dashboard/report/", dashboard_report, name="dashboard_report"),
    path("predict/top-productos/", predict_top_productos, name="predict_top_productos"),
]