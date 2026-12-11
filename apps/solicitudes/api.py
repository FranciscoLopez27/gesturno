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
class TipoSerializer(serializers.ModelSerializer):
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
    tipo_descuenta = serializers.BooleanField(source='tipo.descuenta_saldo', read_only=True)
    estado_texto = serializers.CharField(source='get_estado_display', read_only=True)
    dias_habiles = serializers.IntegerField(read_only=True)
    trabajador_nombre = serializers.SerializerMethodField()
    saldo_trabajador = serializers.SerializerMethodField()

    class Meta:
        model  = Solicitud
        fields = ['id', 'tipo', 'tipo_nombre', 'tipo_descuenta', 'fecha_inicio', 'fecha_termino', 'motivo',
                'estado', 'estado_texto', 'dias_habiles', 'trabajador_nombre', 'saldo_trabajador',
                'creado', 'actualizado']
        read_only_fields = ['estado', 'creado', 'actualizado']

    def get_trabajador_nombre(self, obj):
        return nombre_de(obj.trabajador)

    def get_saldo_trabajador(self, obj):
        perfil = Perfil.objects.filter(usuario=obj.trabajador).first()
        return perfil.dias_vacaciones if perfil else 0

def guardar_validando(solicitud):
    """Aplica las reglas de negocio del modelo (clean) antes de guardar.
    Devuelve None si todo está bien, o una Response con los errores."""

    try:
        solicitud.full_clean()
    except  DjangoValidationError as error:
        return Response(error.message_dict, status=status.HTTP_400_BAD_REQUEST)
    solicitud.save()
    return None

# Vista de la api

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    usuario = authenticate(username=request.data.get('username'), password=request.data.get('password'))
    if usuario is None:
        return Response({'detalle': 'Usuario o contraseña incorrecta.'}, status=status.HTTP_400_BAD_REQUEST)
    token, _ = Token.objects.get_or_create(user=usuario)
    return Response({
        'token': token.key,
        'usuario': usuario.username,
        'nombre': nombre_de(usuario),
        'rol': 'jefatura' if es_jefatura(usuario) else 'trabajador',
    })

@api_view(['GET'])
def resume(request):
    hoy = timezone.localdate()
    perfil = Perfil.objects.filter(usuario=request.user).first()
    proximo = Turno.objects.filter(trabajador=request.user, fecha__gte=hoy).first()
    return Response({
        'nombre': nombre_de(request.user),
        'saldo_vacaciones': perfil.dias_vacaciones if perfil else 0,
        'proximo_turno': TurnoSerializer(proximo).data if proximo else None,
        'pendientes': Solicitud.objects.filter(trabajador=request.user, estado='pendiente').count(),
    })

@api_view(['GET'])
def turnos(request):
    lista = Turno.objects.filter(trabajador=request.user, fecha__gte=timezone.localdate())
    return Response(TurnoSerializer(lista, many=True).data)

@api_view(['GET'])
def tipos(request):
    return Response(TipoSerializer(TipoSolicitud.objects.all(), many=True).data)

@api_view(['GET', 'POST'])
def solicitudes(request):
    if request.method == 'GET':
        if es_jefatura(request.user):
            lista = Solicitud.objects.select_related('tipo', 'trabajador').all()
        else:
            lista = Solicitud.objects.select_related('tipo', 'trabajador').filter(trabajador=request.user)
        return Response(SolicitudSerializer(lista, many=True).data)

    # El trabajador crea una solicitud propia
    serializer = SolicitudSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    solicitud = Solicitud(trabajador=request.user, **serializer.validated_data)
    error = guardar_validando(solicitud)
    if error:
        return error
    return Response(SolicitudSerializer(solicitud).data, status=status.HTTP_201_CREATED)

@api_view(['DELETE'])
def cancelar(request, pk):
    solicitud = get_object_or_404(Solicitud, pk=pk, trabajador=request.user, estado='pendiente')
    solicitud.delete()
    return Response(status=status.HTTP_204_NO_CONTENT)

@api_view(['POST'])
def decidir(request, pk):
    if not es_jefatura(request.user):
        return Response({'detalle': 'Solo la jefatura puede aprobar o rechazar.'}, status=status.HTTP_403_FORBIDDEN)
    estado = request.data.get('estado')
    if estado not in ('aprobada', 'rechaza'):
        return Response({'detalle': 'El estado debe ser "aprobada" o "rechazada".'}, status=status.HTTP_400_BAD_REQUEST)
    solicitud = get_object_or_404(Solicitud, pk=pk)
    solicitud.estado = estado
    error = guardar_validando(solicitud)
    if error:
        return error
    return Response(SolicitudSerializer(solicitud).data)