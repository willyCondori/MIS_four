import uuid
from django.db import models


class Rol(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    rol = models.CharField(max_length=50, unique=True)

    def __str__(self):
        return self.rol