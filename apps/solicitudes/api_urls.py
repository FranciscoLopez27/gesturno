from django.urls import path
from . import api

urlpatterns = [
    path('login/', api.login),
    path('resumen/', api.resumen),
    path('turnos/', api.turnos),
    path('tipos/', api.tipos),
    path('solicitudes/', api.solicitudes),
    path('solicitudes/<int:pk>/', api.cancelar),
    path('solicitudes/<int:pk>/decidir/', api.decidir),
]

