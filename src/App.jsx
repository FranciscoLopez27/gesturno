// Todas las rutas (pantallas) de la app
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Inicio from './pages/trabajador/Inicio'
import Turnos from './pages/trabajador/Turnos'
import Perfil from './pages/trabajador/Perfil'
import InstalarApp from './pages/trabajador/InstalarApp'
import Solicitudes from './pages/trabajador/Solicitudes'
import DetalleSolicitud from './pages/trabajador/DetalleSolicitud'
import NuevaSolicitud from './pages/trabajador/NuevaSolicitud'
import SolicitudEnviada from './pages/trabajador/SolicitudEnviada'
import Notificaciones from './pages/trabajador/Notificaciones'
import JefaturaInicio from './pages/jefatura/JefaturaInicio'
import WebPlanificacion from './pages/jefatura/WebPlanificacion'
import WebSolicitudes from './pages/jefatura/WebSolicitudes'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Trabajador (diseño móvil) */}
      <Route path="/inicio" element={<Inicio />} />
      <Route path="/turnos" element={<Turnos />} />
      <Route path="/solicitudes" element={<Solicitudes />} />
      <Route path="/solicitudes/:id" element={<DetalleSolicitud />} />
      <Route path="/nueva" element={<NuevaSolicitud />} />
      <Route path="/enviada" element={<SolicitudEnviada />} />
      <Route path="/notificaciones" element={<Notificaciones />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/instalar" element={<InstalarApp />} />

      {/* Jefatura: versión web (escritorio) */}
      <Route path="/jefatura" element={<JefaturaInicio />} />
      <Route path="/jefatura/planificacion" element={<WebPlanificacion />} />
      <Route path="/jefatura/aprobaciones" element={<WebSolicitudes />} />

      {/* Cualquier otra ruta vuelve al login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
