# GesTurno: maqueta interactiva

Esta carpeta tiene la **maqueta interactiva** de GesTurno: los mockups de la aplicación convertidos en pantallas que se pueden recorrer y usar desde el computador o el celular.

Sirve para mostrar cómo se verá y cómo se usará GesTurno, tanto para el **trabajador** (en el celular) como para la **jefatura** (en el computador y en el celular). Todavía no se conecta a una base de datos: trabaja con datos de ejemplo.

> El sistema real (hecho en Django) está en la carpeta principal del repositorio. Ver el [README principal](../README.md).

## Probarla sin instalar nada

La maqueta está publicada en internet:

**https://gesturno-app.vercel.app**

Se puede abrir desde cualquier navegador. En el celular también se puede **instalar como aplicación**:

- **Android (Chrome):** menú ⋮ → *Instalar aplicación*.
- **iPhone (Safari):** botón *Compartir* → *Agregar a inicio*.

Una vez instalada, se pueden seguir viendo los turnos aunque no haya internet.

## Cómo usarla

1. En la pantalla de inicio de sesión no hay que escribir usuario ni contraseña: basta con elegir **Trabajador** o **Jefatura** y presionar *Ingresar*.
2. Para ver cómo se conectan los dos roles:
   - Entra como **Jefatura** y aprueba (o rechaza) una solicitud pendiente.
   - Cierra sesión y entra como **Trabajador**.
   - La solicitud aparece con su nuevo estado y llega una notificación.
3. Si recargas la página, todo vuelve a los datos de ejemplo del principio.

## Qué pantallas tiene

**Trabajador** (en el celular se ve como una app con barra abajo; en el computador, con un menú al costado)

- **Inicio:** saldo de vacaciones, turno de hoy, solicitudes pendientes y actividad reciente.
- **Mis turnos:** la semana de trabajo, con botones para avanzar o retroceder de semana.
- **Mis solicitudes:** lista con filtros (todas, pendientes, aprobadas y rechazadas).
- **Detalle de una solicitud:** sus datos, el historial de cambios y la opción de cancelarla si sigue pendiente.
- **Nueva solicitud:** formulario que avisa si las fechas están mal o si no alcanza el saldo de vacaciones.
- **Solicitud enviada:** confirmación con el resumen.
- **Notificaciones:** avisos de solicitudes aprobadas o rechazadas.
- **Perfil:** datos del trabajador y cerrar sesión.
- **Instalar app:** pasos para iPhone y Android.
- **Sin conexión:** si no hay internet aparece un aviso y no se pueden crear solicitudes nuevas.

**Jefatura en el computador**

- **Planificación de turnos:** la semana de todo el equipo, con una fila que cuenta cuántas personas hay por turno. Si hay menos de 2, se marca en rojo.
- **Aprobación de solicitudes:** permite aprobar, rechazar o asignar un reemplazo.

**Jefatura en el celular**

- **Bandeja:** solicitudes por revisar.
- **Revisar solicitud:** asignar reemplazo, aprobar o rechazar.
- **Cobertura de hoy:** quién está en cada turno (solo para consultar).

## Lo que todavía no funciona (es solo maqueta)

- No hay usuarios ni contraseñas reales.
- No hay base de datos: los cambios se pierden al recargar la página.
- Las notificaciones aparecen solo dentro de la app; aún no llegan al teléfono como notificación real.
- Algunos botones solo se muestran, sin función: Generar rotación, Equipo, Reportes, Historial de cambios, Mis datos, Ayuda y ¿Olvidaste tu contraseña?
- El documento adjunto de una solicitud no se sube; solo se muestra su nombre.
- La planificación tiene datos de una sola semana.

## Ejecutarla en tu computador (opcional)

Solo es necesario si quieres modificarla. Necesitas tener instalado [Node.js](https://nodejs.org/) (versión 20 o superior).

```bash
git clone https://github.com/FranciscoLopez27/gesturno.git
cd gesturno/maqueta
npm install
npm run dev
```

Luego abre en el navegador la dirección que aparece en la terminal (normalmente http://localhost:5173).

Para probar la versión final, con la instalación y el modo sin conexión activos:

```bash
npm run build
npm run preview
```

## Con qué se hizo

- **React**, una herramienta para construir pantallas web, junto con **Vite** para ejecutarla.
- **PWA** (aplicación web progresiva): lo que permite instalarla en el celular y usarla sin conexión.
- Íconos de **Lucide** y fuente **Roboto**.

## Integrantes

- Francisco López
- Sandro Pizarro
