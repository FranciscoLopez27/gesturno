"""API de GesTurno para la APP móvil (DJANGO REST Framework)"""

from django.contrib.auth import authenticate
from django.core.exceptions import ValidationError as DjangoValidationError
from django.shortcuts import get_object_or_404
from django.utils import timezone
from rest_framework import serializers, status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import Perfil, Solicitud, TipoSolicitud, Turno


def es_jefatura(usuario):
    """La jefatura son los usuarios con acceso al panel 'is_staff'."""
    return usuario.is_staff

def nombre_de(usuario):
    return usuario.get_full_name() or usuario.username

# Serializadores que convierten a JSON y al revés
class TipoSerializer(serializers.ModelsSerializer):
    class Meta:
        model = TipoSolicitud
        fields = ['id', 'nombre', 'dias_maximos', 'requiere_respaldo', 'descuenta_saldo']

class TurnoSerializer(serializers.ModelSerializer):
    jornada_texto = serializers.CharField(source='get_jornada_display', read_only=True)

    class Meta:
        model = Turno
        fields = ['id', 'fecha', 'jornada', 'jornada_texto', 'hora_inicio', 'hora_termino', 'observacion']

class SolicitudSerializer(serializers.ModelSerializer):
    tipo_nombre = serializers.CharField(source='tipo.nombre', read_only=True)
    estado_texto = serializers.CharField(source='get_estado_display', read_only=True)
    dias_habiles = serializers.IntegerField(read_only=True)
    trabajador_nombre = serializers.SerializerMethodField()

    class Meta:
        model  = Solicitud
        fields = ['id', 'tipo', 'tipo_nombre', 'fecha_inicio', 'fecha_termino', 'motivo', 'estado',
                'estado_texto', 'dias_habiles', 'trabajador_nombre', 'creado']
        read_only_fields = ['estado', 'creado']

    def get_trabajador_nombre(self, obj):
        return nombre_de(obj.trabajador)