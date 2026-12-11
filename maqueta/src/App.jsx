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
import JefaBandeja from './pages/jefatura/JefaBandeja'
import JefaDetalle from './pages/jefatura/JefaDetalle'
import JefaCobertura from './pages/jefatura/JefaCobertura'
import { useApp } from './context/AppContext'

function App() {
  const { usuario } = useApp()

  // Sin sesión iniciada, cualquier ruta muestra el inicio de sesión
  if (!usuario) {
    return (
      <Routes>
        <Route path="*" element={<Login />} />
      </Routes>
    )
  }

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

      {/* Jefatura: versión móvil (celular) */}
      <Route path="/jefatura/bandeja" element={<JefaBandeja />} />
      <Route path="/jefatura/solicitudes/:id" element={<JefaDetalle />} />
      <Route path="/jefatura/cobertura" element={<JefaCobertura />} />

      {/* Cualquier otra ruta vuelve al login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
