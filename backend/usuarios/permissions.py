from rest_framework.permissions import BasePermission


class EsAdministrador(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user and
            request.user.rol.rol == "Administrador"
        )


class EsGerente(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user and
            request.user.rol.rol == "Gerente"
        )


class EsOperador(BasePermission):

    def has_permission(self, request, view):
        return (
            request.user and
            request.user.rol.rol == "Operador"
        )