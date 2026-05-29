from django.db import models
import uuid

class VentaHistorica(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    
    # Llaves foráneas a tus modelos existentes
    producto = models.ForeignKey('productos.Producto', on_delete=models.CASCADE, related_name='ventas')
    distribuidor = models.ForeignKey('distribuidores.Distribuidor', on_delete=models.CASCADE, related_name='ventas')
    
    # Datos de la transacción
    fecha_venta = models.DateField()
    cantidad_unidades = models.IntegerField()
    precio_unitario_usd = models.DecimalField(max_digits=10, decimal_places=2)
    total_venta_usd = models.DecimalField(max_digits=12, decimal_places=2)
    
    # Metadatos lógicos
    canal_venta = models.CharField(max_length=50, default="Mayorista") # Mayorista, Retail, Conviniencia
    creado_en = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'comercial_venta_historica'
        verbose_name = 'Venta Histórica'
        verbose_name_plural = 'Ventas Históricas'

    def save(self, *args, **kwargs):
        # Calculamos el total automáticamente antes de guardar
        self.total_venta_usd = self.cantidad_unidades * self.precio_unitario_usd
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Venta {self.producto.nombre} - Cant: {self.cantidad_unidades} ({self.fecha_venta})"
    
class Campania(models.Model):
    nombre = models.CharField(max_length=150)
    objetivo_ventas = models.DecimalField(max_digits=10, decimal_places=2)
    presupuesto = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)

    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()

    descripcion = models.TextField(blank=True, null=True)

    canal = models.CharField(
        max_length=50,
        choices=[
            ("email", "Email"),
            ("redes", "Redes Sociales"),
            ("distribuidores", "Distribuidores"),
            ("ads", "Publicidad"),
        ],
        default="email"
    )

    estado = models.CharField(
        max_length=20,
        choices=[
            ("planificada", "Planificada"),
            ("activa", "Activa"),
            ("finalizada", "Finalizada"),
        ],
        default="planificada"
    )

    ventas_generadas = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    conversion_rate = models.FloatField(default=0)

    creado_en = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nombre    