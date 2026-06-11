from rest_framework.permissions import BasePermission


class EsAdministrador(BasePermission):

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        rol = getattr(user, "rol", None)

        if not rol:
            return False

        return getattr(rol, "rol", None) == "Administrador"


class EsGerente(BasePermission):

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        rol = getattr(user, "rol", None)

        return getattr(rol, "rol", None) == "Gerente"


class EsOperador(BasePermission):

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        rol = getattr(user, "rol", None)

        return getattr(rol, "rol", None) == "Operador"