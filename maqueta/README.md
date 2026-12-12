# GesTurno: app móvil y web (React + Capacitor)

Esta carpeta tiene la **app de GesTurno** para el trabajador y la jefatura. Empezó como la maqueta interactiva de los mockups y ahora está **conectada a la API de Django**: inicia sesión con usuarios reales y muestra el saldo, los turnos y las solicitudes de la base de datos.

Con **Capacitor**, el mismo código se publica de tres formas:

| Versión | Cómo se obtiene |
|---|---|
| **Web / PWA** | Publicada en **https://gesturno.vercel.app** |
| **Android (APK)** | Se compila sola en GitHub: pestaña [Actions](https://github.com/FranciscoLopez27/gesturno/actions) → *App móvil (Android e iOS)* → *Artifacts* → **GesTurno-android-apk** |
| **iOS** | Proyecto Xcode en `ios/`; GitHub lo compila para el simulador de iPhone (**GesTurno-ios-simulador**) |

> El sistema Django y la API están en la carpeta principal del repositorio. Ver el [README principal](../README.md).

## Cómo usarla

1. Inicia sesión con un usuario del sistema (por ejemplo, `maria.gonzales`). El servidor decide si entras como **trabajador** o como **jefatura** (usuarios con acceso al panel).
2. Para ver cómo se conectan los dos roles:
   - Como **trabajador**, crea una solicitud.
   - Cierra sesión (en *Perfil*) y entra como **jefatura**; aprueba o rechaza la solicitud.
   - Vuelve a entrar como trabajador: la solicitud aparece con su nuevo estado y el saldo actualizado.
3. Los cambios quedan guardados en el servidor, también para el sitio y el panel de Django.

## Qué es real y qué es de ejemplo

| Parte | Origen de los datos |
|---|---|
| Inicio de sesión | **Real** (usuario y contraseña de Django, con token) |
| Inicio: saldo, próximo turno y pendientes | **Real** |
| Mis turnos (también sin conexión, con los últimos datos guardados) | **Real** |
| Mis solicitudes: ver, crear (con calendario) y cancelar | **Real**, con las reglas de negocio del servidor |
| Jefatura: aprobar o rechazar | **Real**: descuenta o devuelve el saldo |
| Planificación semanal, cobertura y reemplazos | Ejemplo (`src/data/datos.json`) |
| Notificaciones | Ejemplo, solo dentro de la app |

También quedan solo como diseño: Generar rotación, Equipo, Reportes, Historial de cambios, Mis datos, Ayuda y ¿Olvidaste tu contraseña? Las solicitudes que requieren documento de respaldo se envían desde el sitio web.

## Ejecutarla en tu computador

Necesitas [Node.js](https://nodejs.org/) **24 o superior**.

```bash
git clone https://github.com/FranciscoLopez27/gesturno.git
cd gesturno/maqueta
npm install
npm run dev
```

Luego abre http://localhost:5173. Por defecto usa la API publicada (`https://gesturnoapp.pythonanywhere.com/api`). Para usar el servidor de tu computador, crea un archivo `.env.local` con:

```
VITE_API_URL=http://127.0.0.1:8000/api
```

## Generar las apps Android e iOS

Las compila GitHub Actions en cada push que cambia esta carpeta (archivo `../.github/workflows/app-movil.yml`). Para hacerlo a mano:

```bash
npm run build          # compila la app web en dist/
npx cap sync           # copia dist/ a los proyectos android/ e ios/
npx cap open android   # abre el proyecto en Android Studio
npx cap open ios       # abre el proyecto en Xcode (solo en macOS)
```

> En Windows, `npx cap sync ios` puede fallar al crear enlaces simbólicos (EPERM). No afecta a Android: el proyecto iOS se sincroniza y compila en macOS (por ejemplo, en GitHub Actions).

## Estructura

```
maqueta/
├── android/              Proyecto Android (Capacitor)
├── ios/                  Proyecto iOS / Xcode (Capacitor)
├── capacitor.config.json Nombre e identificador de la app (cl.gesturno.app)
├── src/
│   ├── api.js            Conexión con la API (token, peticiones y errores)
│   ├── context/          Estado global: datos de la API + datos de ejemplo
│   ├── pages/            Pantallas del trabajador y de la jefatura
│   └── components/       Encabezado, barra de navegación, avisos, etc.
└── vite.config.js        Configuración de Vite y de la PWA
```

## Con qué se hizo

- **React** y **Vite** para las pantallas.
- **Capacitor** para generar las apps Android e iOS desde el mismo código.
- **PWA** (aplicación web progresiva) para instalarla desde el navegador.
- Íconos de **Lucide** y fuente **Roboto**.

## Integrantes

- Francisco López
- Sandro Pizarro
