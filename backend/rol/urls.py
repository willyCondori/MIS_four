from django.urls import path
from .views import listar_roles, crear_rol

urlpatterns = [
    path('', listar_roles, name='listar_roles'),
    path('crear/', crear_rol, name='crear_rol'),
]