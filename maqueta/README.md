# GesTurno

App web para revisar turnos y pedir días libres y vacaciones. Se puede usar desde el computador o instalarla en el celular.

Este es el mockup funcional del ramo **Taller de Desarrollo Web y Móvil (APTC106)**. Todavía no tiene backend: usa datos de ejemplo y todo se guarda en memoria mientras la página está abierta.

## Integrantes

- Sandro Pizarro
- Francisco López

## Enlaces

- Repositorio: https://github.com/SandroEsteban/gesturno-app
- App publicada: https://gesturno-app.vercel.app

## Qué usamos

- React + Vite
- React Router (navegación entre pantallas)
- vite-plugin-pwa (para instalarla en el celular y verla sin conexión)
- CSS simple, fuente Roboto e íconos de Lucide

## Cómo correrlo en tu computador

Necesitas tener Node.js instalado.

```bash
git clone https://github.com/SandroEsteban/gesturno-app.git
cd gesturno-app
npm install
npm run dev
```

Después abre la dirección que aparece en la terminal (normalmente http://localhost:5173).

Para probar la versión final (con la PWA activa):

```bash
npm run build
npm run preview
```

## Cómo probarlo

En el login no hay usuarios reales. Eliges **Trabajador** o **Jefatura** y presionas *Ingresar*.

Para ver la conexión entre los dos roles: entra como Jefatura, aprueba una solicitud, cierra sesión y entra como Trabajador. La solicitud aparece como "Aprobada" y te llega una notificación. Si recargas la página, los datos vuelven a como estaban al principio.

## Qué hace cada pantalla

**Login**
- Elegir el rol de demostración (Trabajador o Jefatura) y entrar.

**Trabajador** (responsivo: en el celular se ve como app con barra abajo; en el computador ocupa toda la pantalla con un menú lateral)
- Inicio: saldo de vacaciones, turno de hoy, solicitudes pendientes y actividad reciente.
- Mis turnos: calendario de la semana, con botones para pasar a la semana siguiente o volver a la anterior.
- Mis solicitudes: lista con filtros (Todas, Pendientes, Aprobadas, Rechazadas).
- Detalle de solicitud: datos de la solicitud, historial de cambios y opción de cancelarla si está pendiente.
- Nueva solicitud: formulario que revisa las fechas (formato, fecha de término anterior a la de inicio, saldo de vacaciones). Tiene un botón para ver un ejemplo de error.
- Solicitud enviada: confirmación con el resumen de lo que se envió.
- Notificaciones: marcar todas como leídas o tocar una para marcarla.
- Perfil: datos del trabajador, saldo de vacaciones y cerrar sesión.
- Instalar app: pasos para iPhone y para Android, en pestañas.
- Sin conexión: si no hay internet aparece un aviso y no se puede crear una solicitud nueva.

**Jefatura en computador** (pantallas de 1024 px o más)
- Planificación de turnos: tabla semanal del equipo con una fila de cobertura calculada. Si un turno tiene menos de 2 personas, se marca en rojo y aparece una alerta. Botón para publicar los cambios.
- Aprobación de solicitudes: lista con filtros y detalle. Se puede aprobar, rechazar o asignar un reemplazo cuando la solicitud afecta la cobertura.

**Jefatura en celular**
- Solicitudes: resumen de pendientes y lista por revisar.
- Revisar solicitud: asignar reemplazo, aprobar o rechazar.
- Cobertura de hoy: quién está en cada turno y las próximas alertas (solo para consultar).

## Lo que todavía es maqueta

- No hay usuarios ni contraseñas reales.
- No hay base de datos: al recargar la página se pierden los cambios.
- Las notificaciones aparecen solo dentro de la app (no son notificaciones push reales).
- Botones sin función por ahora: Generar rotación, Equipo, Reportes, Historial de cambios, Mis datos, Ayuda y ¿Olvidaste tu contraseña?
- El documento adjunto no se sube a ningún lado, solo se muestra su nombre.
- La planificación tiene datos de una sola semana.
