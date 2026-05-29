from rest_framework.routers import DefaultRouter
from .views import OportunidadDistribuidorViewSet

router = DefaultRouter()

router.register(
    r"oportunidades",
    OportunidadDistribuidorViewSet,
    basename="oportunidades"
)

urlpatterns = router.urls