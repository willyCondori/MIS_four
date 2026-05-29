import uuid

from django.db import models
from distribuidores.models import Distribuidor


class OportunidadDistribuidor(models.Model):

    ESTADOS = [
        ("lead", "Lead"),
        ("contactado", "Contactado"),
        ("negociacion", "Negociación"),
        ("cerrado", "Cerrado"),
        ("perdido", "Perdido"),
    ]

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False
    )

    distribuidor = models.ForeignKey(
        Distribuidor,
        on_delete=models.CASCADE,
        related_name="oportunidades"
    )

    titulo = models.CharField(max_length=255)

    descripcion = models.TextField(
        blank=True,
        null=True
    )

    estado = models.CharField(
        max_length=20,
        choices=ESTADOS,
        default="lead"
    )

    monto_estimado = models.DecimalField(
        max_digits=12,
        decimal_places=2,
        default=0
    )

    fecha_cierre_estimada = models.DateField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.titulo} - {self.distribuidor}"