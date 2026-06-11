from rest_framework import serializers
from .models import OportunidadDistribuidor


class OportunidadDistribuidorSerializer(serializers.ModelSerializer):
    class Meta:
        model = OportunidadDistribuidor
        fields = "__all__"