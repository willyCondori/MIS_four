from django.urls import path
from .views import predict_ventas, train_model_view

urlpatterns = [
    path("predict/ventas/", predict_ventas, name="predict-ventas"),
    path("train/ventas/", train_model_view, name="train-ventas"),
]