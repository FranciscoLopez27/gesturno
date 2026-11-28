# GesTurno

Aplicación web para la gestión de turnos, días libres, vacaciones y permisos de equipos de trabajo. Se puede usar desde el navegador o **instalar como aplicación** en el computador o el celular (PWA), sin pasar por una tienda de aplicaciones.

Proyecto del ramo **Taller de Desarrollo Web y Móvil (APTC106)**, Universidad Andrés Bello. Construido a partir del ejemplo de CRUD entregado en clases y adaptado a la propuesta GesTurno.

Repositorio: https://github.com/FranciscoLopez27/gesturno

## Funcionalidades

**Trabajadores** (desde el sitio o la app instalada):
- Iniciar y cerrar sesión.
- Ver su saldo de vacaciones disponible en la página de inicio.
- Crear, ver, editar y cancelar sus solicitudes (vacaciones, permiso médico, matrimonio, nacimiento y día administrativo).
- Ver solo sus propias solicitudes; no pueden ver ni modificar las de otros.
- Editar o cancelar solicitudes solo mientras están pendientes.
- Consultar sus próximos turnos.

**Jefatura o administración** (desde el panel de administración de Django):
- Configurar los tipos de solicitud y sus reglas.
- Aprobar o rechazar solicitudes.
- Asignar turnos.
- Registrar el saldo de vacaciones de cada trabajador.

**Reglas de negocio:**
1. La fecha de término no puede ser anterior a la de inicio.
2. No se pueden crear solicitudes con fecha de inicio en el pasado.
3. Cada tipo puede tener un máximo de días hábiles por solicitud.
4. Algunos tipos exigen adjuntar un documento de respaldo.
5. Las vacaciones no pueden superar el saldo disponible. Al aprobarse, sus días hábiles se descuentan del saldo; si una aprobación se revierte (a rechazada o pendiente), los días se devuelven.

## Novedades de la versión 2 (semanas 8 y 9)

- **Aplicación instalable (PWA):** manifiesto web, íconos, *service worker* y página sin conexión. Se instala desde Chrome o Edge sin tienda de aplicaciones.
- **Diseño adaptado a celular:** en pantallas pequeñas, las solicitudes y los turnos se muestran como tarjetas y el menú lateral (☰) funciona correctamente.
- **Inicio con resumen:** tarjetas con el saldo de vacaciones, el próximo turno y las solicitudes pendientes.
- **Estados y jornadas con color:** pendiente, aprobada y rechazada; mañana, tarde y noche, con el turno de hoy destacado.
- **Nuevo inicio de sesión:** tarjeta centrada con el logo de la aplicación.
- **Devolución de saldo:** al revertir unas vacaciones aprobadas, los días vuelven al saldo del trabajador.
- **Aprobación rápida para la jefatura:** el estado de las solicitudes se puede cambiar directamente desde el listado del panel de administración.

## Requisitos

- [Python](https://www.python.org/downloads/) 3.12 o superior.
- [Git](https://git-scm.com/downloads).
- Google Chrome o Microsoft Edge, para instalar la aplicación (PWA).

## Instalación en otro equipo

**1. Clonar el repositorio**

```bash
git clone https://github.com/FranciscoLopez27/gesturno.git
cd gesturno
```

**2. Crear y activar el entorno virtual**

Windows (PowerShell):
```powershell
py -m venv venv
venv\Scripts\activate
```

macOS o Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```

En Windows, si la activación muestra un error de permisos, ejecutar una vez y volver a intentar:
```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

**3. Instalar las dependencias**

```bash
pip install -r requirements.txt
```

**4. Crear la base de datos**

```bash
python manage.py migrate
```

**5. Crear un usuario administrador (jefatura)**

```bash
python manage.py createsuperuser
```

## Ejecución

Con el entorno virtual activado:

```bash
python manage.py runserver
```

- Sitio: http://127.0.0.1:8000/
- Panel de administración: http://127.0.0.1:8000/admin/

Para detener el servidor: `Ctrl + C`.

## Datos iniciales

La base de datos no se incluye en el repositorio, por lo que una instalación nueva parte vacía. Desde el panel de administración (`/admin/`), con el usuario administrador:

1. **Usuarios:** crear al menos un usuario trabajador (por ejemplo, `maria.gonzalez`).
2. **Tipos de solicitudes:** crear los tipos con sus reglas. Ejemplo:

   | Nombre | Días máximos | Requiere respaldo | Descuenta saldo |
   |---|---|---|---|
   | Vacaciones | (vacío) | No | Sí |
   | Permiso médico | (vacío) | Sí | No |
   | Matrimonio | 5 | No | No |
   | Nacimiento | 5 | No | No |
   | Día administrativo | 1 | No | No |

3. **Perfiles:** crear un perfil para cada trabajador con sus días de vacaciones disponibles.
4. **Turnos:** asignar turnos a los trabajadores desde hoy en adelante.

Luego, cerrar sesión en el panel e ingresar al sitio (http://127.0.0.1:8000/) con el usuario trabajador.

## Instalar la aplicación (PWA)

1. Con el servidor corriendo, abrir http://127.0.0.1:8000/ en **Chrome** o **Edge**.
2. Hacer clic en el ícono de **instalar** que aparece en la barra de direcciones (o en el menú ⋮ → *Transmitir, guardar y compartir* → *Instalar página como app*).
3. GesTurno se abre en su propia ventana y queda un acceso directo en el escritorio o el menú de inicio.

Para comprobar la instalación: `F12` → pestaña **Application** → **Manifest** (nombre e íconos) y **Service workers** (estado *activated and is running*). Al marcar **Offline** y recargar, se muestra la página "Sin conexión".

**Nota:** los navegadores solo permiten instalar una PWA desde `localhost` o desde un sitio con HTTPS. Para instalarla en un celular, la aplicación debe estar publicada en un servidor con HTTPS.

## Estructura del proyecto

```
gesturno/
├── crud/                          Configuración del proyecto (settings y URLs principales)
├── docs/                          Mockups de la aplicación móvil y del panel web
├── apps/solicitudes/              Aplicación principal
│   ├── models.py                  Modelos: TipoSolicitud, Solicitud, Turno y Perfil
│   ├── forms.py                   Formularios de solicitud y de inicio de sesión
│   ├── views.py                   Vistas (controladores)
│   ├── urls.py                    Rutas de la aplicación (incluye manifest, service worker y página sin conexión)
│   ├── admin.py                   Configuración del panel de administración
│   ├── static/solicitudes/icons/  Íconos de la aplicación instalable
│   └── templates/
│       ├── manifest.json          Manifiesto de la PWA
│       ├── sw.js                  Service worker
│       ├── offline.html           Página sin conexión
│       └── solicitudes/           Plantillas de las páginas del sitio
├── manage.py
└── requirements.txt
```

## Tecnologías

- Python 3 y Django 6.1 (patrón Modelo-Vista-Template).
- SQLite como base de datos.
- Materialize CSS para la interfaz.
- Web App Manifest y Service Worker para la aplicación instalable.

## Limitaciones conocidas

- Los días hábiles se cuentan de lunes a viernes, sin considerar feriados.
- El saldo de vacaciones se ingresa manualmente; no se calcula a partir de la fecha de ingreso.
- Si se elimina desde el panel una solicitud de vacaciones ya aprobada, los días no se devuelven al saldo.
- La jefatura trabaja desde el panel de administración de Django; aún no tiene pantallas propias en el sitio.
- La aplicación funciona en un servidor local; todavía no está publicada en internet.

## Mockups

Diseño de la aplicación móvil del trabajador, del panel web de la jefatura y de la integración entre ambos, elaborado con Claude Design: [docs/mockups_gesturno.pdf](docs/mockups_gesturno.pdf)

## Autores

- Francisco López
- Sandro Pizarro