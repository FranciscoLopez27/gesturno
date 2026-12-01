# GesTurno

GesTurno es una aplicación para que los equipos que trabajan por turnos puedan **revisar sus horarios y pedir días libres, vacaciones y permisos** sin depender de una planilla Excel.

- El **trabajador** la usa desde el celular: ve su saldo de vacaciones, su próximo turno y sus solicitudes.
- La **jefatura** la usa desde el computador: aprueba o rechaza solicitudes y organiza los turnos.

Se puede abrir desde el navegador o **instalar como aplicación** en el computador o el celular, sin pasar por una tienda de aplicaciones.

Proyecto del ramo **Taller de Desarrollo Web y Móvil (APTC106)**, Universidad Andrés Bello.

## Qué hay en este repositorio

| Parte | Dónde está | Para qué sirve |
|---|---|---|
| **Sistema GesTurno (Django)** | Carpeta principal | La aplicación real, con base de datos, usuarios y reglas de negocio. |
| **Maqueta interactiva (React)** | Carpeta [`maqueta/`](maqueta/) | Los mockups convertidos en pantallas navegables, incluidas las de la jefatura. Publicada en **https://gesturno-app.vercel.app** |
| **Mockups de diseño (PDF)** | [`docs/mockups_gesturno.pdf`](docs/mockups_gesturno.pdf) | El diseño de todas las pantallas de la app móvil y de la web. |

La maqueta tiene su propio README con las instrucciones para probarla: [maqueta/README.md](maqueta/README.md).

## Qué puede hacer cada usuario

**Trabajador**
- Iniciar y cerrar sesión.
- Ver en la página de inicio su saldo de vacaciones, su próximo turno y sus solicitudes pendientes.
- Pedir vacaciones, permiso médico, permiso por matrimonio o nacimiento y día administrativo.
- Ver, editar o cancelar sus solicitudes mientras estén pendientes.
- Ver solo sus propias solicitudes (no las de otros).
- Consultar sus próximos turnos.

**Jefatura** (desde el panel de administración)
- Aprobar o rechazar solicitudes directamente desde la lista, sin abrir cada una.
- Asignar turnos.
- Configurar los tipos de solicitud y el saldo de vacaciones de cada trabajador.

## Reglas que revisa la aplicación

1. La fecha de término no puede ser anterior a la de inicio.
2. No se pueden pedir días en el pasado.
3. Algunos tipos tienen un máximo de días (por ejemplo, matrimonio: 5 días).
4. Algunos tipos piden adjuntar un documento (por ejemplo, permiso médico).
5. No se pueden pedir más vacaciones que el saldo disponible. Al aprobarlas, los días se descuentan; si la aprobación se revierte, los días vuelven al saldo.

## Novedades de esta versión (semanas 8 y 9)

- **Se puede instalar como aplicación** y muestra un aviso cuando no hay internet.
- **Se ve bien en el celular:** las solicitudes y los turnos aparecen como tarjetas y el menú funciona.
- **Inicio con resumen:** saldo de vacaciones, próximo turno y solicitudes pendientes.
- **Colores** para los estados (pendiente, aprobada, rechazada) y las jornadas (mañana, tarde, noche), con el turno de hoy destacado.
- **Nueva pantalla de inicio de sesión** con el logo de GesTurno.
- **Devolución de saldo:** si se revierte una aprobación de vacaciones, los días vuelven al trabajador.
- **Aprobación rápida** para la jefatura desde la lista de solicitudes.
- **Maqueta interactiva** con las pantallas que el sistema aún no tiene (por ejemplo, las de la jefatura), publicada en internet.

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

1. **Un usuario trabajador**, por ejemplo `maria.gonzalez` (María González).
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

## Instalarla como aplicación

1. Con la aplicación encendida, abre http://127.0.0.1:8000/ en **Chrome** o **Edge**.
2. Haz clic en el ícono de **instalar** que aparece en la barra de direcciones (o en el menú ⋮ → *Transmitir, guardar y compartir* → *Instalar página como app*).
3. GesTurno se abre en su propia ventana y queda un acceso directo en el escritorio.

> Los navegadores solo permiten instalarla desde el propio computador o desde un sitio publicado con HTTPS. Por eso, en el celular por ahora solo se puede instalar la **maqueta** (https://gesturno-app.vercel.app).

## Lo que falta o tiene limitaciones

- Al contar los días no se descuentan los feriados.
- El saldo de vacaciones se ingresa a mano.
- Si se **elimina** desde el panel una solicitud de vacaciones ya aprobada, los días no vuelven al saldo.
- Las solicitudes pendientes no reservan días, por lo que se puede pedir más de lo que se tiene mientras ninguna esté aprobada.
- La jefatura trabaja desde el panel de administración; sus pantallas propias por ahora existen solo en la maqueta.
- El sistema Django aún no está publicado en internet; la maqueta sí.

## Cómo está organizado (para quien quiera modificarlo)

```
gesturno/
├── apps/solicitudes/   La aplicación: datos, pantallas, reglas e instalación
├── crud/               Configuración general del proyecto
├── docs/               Mockups de diseño en PDF
├── maqueta/            Maqueta interactiva en React (con su propio README)
├── manage.py           Archivo para ejecutar los comandos de Django
└── requirements.txt    Lista de lo que necesita el proyecto
```

**Tecnologías:** Python y Django (sistema), SQLite (base de datos), Materialize (diseño de las pantallas), React (maqueta) y PWA (instalación como aplicación).

## Autores

- Francisco López
- Sandro Pizarro
