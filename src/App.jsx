// Todas las rutas (pantallas) de la app
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Inicio from './pages/trabajador/Inicio'
import Turnos from './pages/trabajador/Turnos'
import Perfil from './pages/trabajador/Perfil'
import InstalarApp from './pages/trabajador/InstalarApp'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      {/* Trabajador (diseño móvil) */}
      <Route path="/inicio" element={<Inicio />} />
      <Route path="/turnos" element={<Turnos />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/instalar" element={<InstalarApp />} />

      {/* Cualquier otra ruta vuelve al login */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

export default App
