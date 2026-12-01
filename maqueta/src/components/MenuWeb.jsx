// Menú lateral de la versión web de la jefatura
import { NavLink, Link, useNavigate } from 'react-router-dom'
import { CalendarDays, FileText, Users, ChartColumn, History, LogOut, Smartphone } from 'lucide-react'
import { useApp } from '../context/AppContext'

function MenuWeb() {
  const { datos, solicitudes, setRol } = useApp()
  const navigate = useNavigate()
  const pendientes = solicitudes.filter((s) => s.estado === 'Pendiente').length

  function salir() {
    setRol(null)
    navigate('/')
  }

  return (
    <aside className="web-menu">
      <div className="web-marca">
        <span className="logo">GT</span>
        <span>
          <b style={{ fontSize: 18, display: 'block' }}>GesTurno</b>
          <span style={{ fontSize: 12, color: '#BFE0D8' }}>Panel de jefatura</span>
        </span>
      </div>

      <nav aria-label="Secciones">
        <NavLink to="/jefatura/planificacion"><CalendarDays size={20} />Planificación</NavLink>
        <NavLink to="/jefatura/aprobaciones">
          <FileText size={20} />Solicitudes
          {pendientes > 0 && <span className="contador-menu">{pendientes}</span>}
        </NavLink>
        {/* Estas secciones quedan como maqueta para una próxima entrega */}
        <span title="Próximamente"><Users size={20} />Equipo</span>
        <span title="Próximamente"><ChartColumn size={20} />Reportes</span>
        <span title="Próximamente"><History size={20} />Historial de cambios</span>
        <Link to="/jefatura/bandeja"><Smartphone size={20} />Ver versión móvil</Link>
      </nav>

      <div className="web-usuario">
        <span className="avatar">{datos.jefatura.iniciales}</span>
        <span>
          <b style={{ display: 'block' }}>{datos.jefatura.nombre}</b>
          <span style={{ fontSize: 12, color: '#BFE0D8' }}>{datos.jefatura.cargo}</span>
        </span>
        <button onClick={salir} aria-label="Cerrar sesión" title="Cerrar sesión"><LogOut size={20} /></button>
      </div>
    </aside>
  )
}

export default MenuWeb
