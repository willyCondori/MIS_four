from django.urls import path

from .views import (
    login,
    crear_usuario,
    listar_usuarios,
    perfil,
    refresh_token
)

urlpatterns = [
    path('login/', login),
    path('refresh/', refresh_token),
    path('crear/', crear_usuario),
    path('listar/', listar_usuarios),
    path('perfil/', perfil),
]