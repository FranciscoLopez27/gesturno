# GesTurno

GesTurno es una aplicación para que los equipos que trabajan por turnos puedan **revisar sus horarios y pedir días libres, vacaciones y permisos** sin depender de una planilla Excel.

- El **trabajador** la usa desde el celular: ve su saldo de vacaciones, su próximo turno y sus solicitudes.
- La **jefatura** la usa desde el computador o el celular: aprueba o rechaza solicitudes y organiza los turnos.

Proyecto del ramo **Taller de Desarrollo Web y Móvil (APTC106)**, Universidad Andrés Bello.

## Pruébala ahora

| Versión | Dónde | Para quién |
|---|---|---|
| **App Android (APK)** | Pestaña [Actions](https://github.com/FranciscoLopez27/gesturno/actions) → última ejecución en verde de *App móvil (Android e iOS)* → *Artifacts* → **GesTurno-android-apk** | Trabajador y jefatura, en un celular Android |
| **App web / PWA** | **https://gesturno.vercel.app** (en iPhone: Safari → *Compartir* → *Agregar a inicio*) | Trabajador y jefatura, en cualquier navegador o iPhone |
| **Sitio y panel de administración (Django)** | **https://gesturnoapp.pythonanywhere.com** y **/admin/** | Sitio original del trabajador y panel de la jefatura |
| **API** | **https://gesturnoapp.pythonanywhere.com/api/** | La usan la app Android y la app web |

Las tres versiones usan **los mismos datos**: una solicitud creada en el celular aparece en el panel de la jefatura, y si la jefatura la aprueba, el trabajador lo ve en su app.

## Cómo funciona

```
 App Android / iOS (Capacitor) ─┐
 App web / PWA (Vercel) ────────┼──HTTPS──►  API Django REST Framework  ──►  Base de datos
 Sitio y panel Django ──────────┘            (PythonAnywhere)                 (SQLite)
```

- La **app móvil** es la maqueta en React empaquetada con **Capacitor**, un framework híbrido que genera, con el mismo código, el proyecto Android, el proyecto iOS y la versión web.
- La app pide y envía los datos a la **API** con un **token**, que recibe al iniciar sesión.
- Las **reglas de negocio** están en el modelo de Django, así que se aplican igual en la web, en el panel y en la app.
- **GitHub Actions** compila automáticamente el APK de Android y el proyecto iOS cada vez que cambia la app.

## Qué hay en este repositorio

| Parte | Dónde está | Para qué sirve |
|---|---|---|
| **Sistema GesTurno (Django)** | Carpeta principal | Base de datos, usuarios, reglas de negocio, sitio web, panel de administración y API. |
| **App móvil y web (React + Capacitor)** | Carpeta [`maqueta/`](maqueta/) | La app del trabajador y de la jefatura, conectada a la API, con los proyectos Android (`maqueta/android`) e iOS (`maqueta/ios`). |
| **Compilación automática** | [`.github/workflows/app-movil.yml`](.github/workflows/app-movil.yml) | Genera el APK de Android y compila el proyecto iOS en GitHub. |
| **Mockups de diseño (PDF)** | [`docs/mockups_gesturno.pdf`](docs/mockups_gesturno.pdf) | El diseño de todas las pantallas de la app móvil y de la web. |

La app tiene su propio README: [maqueta/README.md](maqueta/README.md).

## Qué puede hacer cada usuario

**Trabajador**
- Iniciar y cerrar sesión.
- Ver en la página de inicio su saldo de vacaciones, su próximo turno y sus solicitudes pendientes.
- Pedir vacaciones, permiso médico, permiso por matrimonio o nacimiento y día administrativo.
- Ver, editar o cancelar sus solicitudes mientras estén pendientes.
- Ver solo sus propias solicitudes (no las de otros).
- Consultar sus próximos turnos.

**Jefatura** (desde la app o el panel de administración)
- Aprobar o rechazar solicitudes, en la app o directamente desde la lista del panel.
- Asignar turnos.
- Configurar los tipos de solicitud y el saldo de vacaciones de cada trabajador.

## Reglas que revisa la aplicación

1. La fecha de término no puede ser anterior a la de inicio.
2. No se pueden pedir días en el pasado.
3. Algunos tipos tienen un máximo de días (por ejemplo, matrimonio: 5 días).
4. Algunos tipos piden adjuntar un documento (por ejemplo, permiso médico).
5. No se pueden pedir más vacaciones que el saldo disponible. Al aprobarlas, los días se descuentan; si la aprobación se revierte, los días vuelven al saldo.

## Novedades de esta versión (semanas 10 y 11)

- **API REST** con Django REST Framework: inicio de sesión con token, resumen, turnos, tipos de solicitud, crear y cancelar solicitudes, y aprobar o rechazar (solo la jefatura).
- **Sistema publicado en internet** en PythonAnywhere, con HTTPS.
- **La app móvil usa datos reales:** la maqueta ahora inicia sesión con usuarios reales y muestra el saldo, los turnos y las solicitudes de la base de datos.
- **App Android e iOS con Capacitor**, compiladas automáticamente con GitHub Actions.
- **Calendario nativo** para elegir las fechas de una solicitud.
- **App web publicada** en https://gesturno.vercel.app, conectada a la misma API.

### Versión anterior (semanas 8 y 9)

- Instalable como aplicación (PWA), vista adaptada al celular, inicio con resumen, colores por estado y jornada, nuevo inicio de sesión, devolución de saldo al revertir una aprobación y aprobación rápida para la jefatura.

## Cómo ejecutarlo en tu computador

Necesitas tener instalado:
- [Python](https://www.python.org/downloads/) 3.12 o superior.
- [Git](https://git-scm.com/downloads).
- Google Chrome o Microsoft Edge (para instalarla como aplicación).

Los comandos se escriben en la terminal (en Windows, PowerShell).

**1. Descargar el proyecto**

```bash
git clone https://github.com/FranciscoLopez27/gesturno.git
cd gesturno
```

**2. Crear un entorno aislado para el proyecto y activarlo**

Windows:
```powershell
py -m venv venv
venv\Scripts\activate
```

macOS o Linux:
```bash
python3 -m venv venv
source venv/bin/activate
```

> En Windows, si aparece un error de permisos al activar, ejecuta una vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` y vuelve a intentarlo.

**3. Instalar lo que necesita el proyecto**

```bash
pip install -r requirements.txt
```

**4. Crear la base de datos**

```bash
python manage.py migrate
```

**5. Crear el usuario de la jefatura (administrador)**

```bash
python manage.py createsuperuser
```

Pedirá un nombre de usuario, un correo (opcional) y una contraseña.

**6. Encender la aplicación**

```bash
python manage.py runserver
```

Luego abre en el navegador:
- **Sitio del trabajador:** http://127.0.0.1:8000/
- **Panel de la jefatura:** http://127.0.0.1:8000/admin/

Para apagarla, presiona `Ctrl + C` en la terminal.

## Cargar datos de prueba

Una instalación nueva parte vacía. Entra al panel de la jefatura (http://127.0.0.1:8000/admin/) con el usuario del paso 5 y crea:

1. **Un usuario trabajador**, por ejemplo `maria.gonzales`.
2. **Los tipos de solicitud**, por ejemplo:

   | Nombre | Días máximos | Requiere respaldo | Descuenta saldo |
   |---|---|---|---|
   | Vacaciones | (vacío) | No | Sí |
   | Permiso médico | (vacío) | Sí | No |
   | Matrimonio | 5 | No | No |
   | Nacimiento | 5 | No | No |
   | Día administrativo | 1 | No | No |

3. **Un perfil** para el trabajador, con sus días de vacaciones disponibles (por ejemplo, 10).
4. **Algunos turnos** para el trabajador, desde hoy en adelante.

Después cierra sesión en el panel y entra al sitio (http://127.0.0.1:8000/) con el usuario trabajador.

**Prueba rápida del saldo:** con 10 días disponibles, pide 3 días de vacaciones como trabajador; apruébalas en el panel y el saldo bajará a 7; cámbialas a rechazada y volverá a 10.

## Usar la API

Con el sistema encendido (en tu computador o en PythonAnywhere), la API está en `/api/`:

| Método y ruta | Qué hace | Quién |
|---|---|---|
| `POST /api/login/` | Recibe `username` y `password`; devuelve el token y el rol | Todos |
| `GET /api/resumen/` | Saldo, próximo turno y solicitudes pendientes | Trabajador |
| `GET /api/turnos/` | Turnos desde hoy | Trabajador |
| `GET /api/tipos/` | Tipos de solicitud | Todos |
| `GET /api/solicitudes/` | Solicitudes propias (la jefatura ve todas) | Todos |
| `POST /api/solicitudes/` | Crea una solicitud (aplica las 5 reglas) | Trabajador |
| `DELETE /api/solicitudes/<id>/` | Cancela una solicitud propia pendiente | Trabajador |
| `POST /api/solicitudes/<id>/decidir/` | Aprueba o rechaza (`{"estado": "aprobada"}`) | Jefatura |

Las peticiones (salvo el inicio de sesión) llevan el encabezado `Authorization: Token <token>`. Para explorarla desde el navegador, inicia sesión en `/admin/` y abre cualquier ruta de `/api/`.

**La jefatura** son los usuarios con acceso al panel (*Es staff* marcado en el usuario).

## Instalar la app en un celular

- **Android:** descarga el APK desde la pestaña *Actions* (ver [Pruébala ahora](#pruébala-ahora)), ábrelo en el celular y acepta instalar apps de esta fuente. Como no viene de Google Play, Android y Play Protect muestran una advertencia.
- **iPhone:** abre https://gesturno.vercel.app en Safari → *Compartir* → *Agregar a inicio*. Para instalarla como app nativa de iOS se necesita un Mac con Xcode y una cuenta de desarrollador de Apple.
- **Computador:** el sitio Django también se puede instalar desde Chrome o Edge (ícono de instalar en la barra de direcciones).

## Publicar cambios en el servidor

El sistema está publicado en PythonAnywhere (usuario `gesturnoapp`). Para actualizarlo después de hacer push:

1. En PythonAnywhere, abre una consola **Bash** y ejecuta:
   ```bash
   cd ~/gesturno
   workon gesturno-venv
   git pull
   ```
   Si cambiaron los modelos, agrega `python manage.py migrate`; si cambiaron los estilos o íconos, `python manage.py collectstatic`.
2. En la pestaña **Web**, presiona **Reload**.

En el servidor, `DEBUG` está apagado y la clave secreta se define en el archivo WSGI, fuera del repositorio (variables de entorno `DJANGO_DEBUG` y `DJANGO_SECRET_KEY`).

## Lo que falta o tiene limitaciones

- En la app, la **planificación semanal, la cobertura, los reemplazos y las notificaciones** siguen siendo datos de ejemplo: todavía no existen en el sistema.
- Las solicitudes que requieren documento de respaldo (por ejemplo, permiso médico) se envían desde el sitio web; la app aún no sube archivos.
- La app de iOS se compila para el simulador; instalarla en un iPhone real requiere una cuenta de desarrollador de Apple.
- Al contar los días no se descuentan los feriados.
- El saldo de vacaciones se ingresa a mano.
- Si se **elimina** desde el panel una solicitud de vacaciones ya aprobada, los días no vuelven al saldo.
- Las solicitudes pendientes no reservan días, por lo que se puede pedir más de lo que se tiene mientras ninguna esté aprobada.
- El plan gratuito de PythonAnywhere usa SQLite y debe renovarse cada tres meses desde su panel.

## Cómo está organizado (para quien quiera modificarlo)

```
gesturno/
├── .github/workflows/  Compilación automática de la app Android e iOS
├── apps/solicitudes/   La aplicación Django: datos, pantallas, reglas, API (api.py, api_urls.py)
├── crud/               Configuración general del proyecto
├── docs/               Mockups de diseño en PDF
├── maqueta/            App en React + Capacitor (con su propio README)
│   ├── android/        Proyecto Android generado por Capacitor
│   ├── ios/            Proyecto iOS (Xcode) generado por Capacitor
│   └── src/api.js      Conexión de la app con la API
├── manage.py           Archivo para ejecutar los comandos de Django
└── requirements.txt    Lista de lo que necesita el proyecto
```

**Tecnologías:** Python, Django y Django REST Framework (sistema y API), SQLite (base de datos), Materialize (sitio web), React y Vite (app), Capacitor (Android e iOS), PWA (instalación desde el navegador), PythonAnywhere y Vercel (publicación) y GitHub Actions (compilación automática).

## Autores

- Francisco López
- Sandro Pizarro
