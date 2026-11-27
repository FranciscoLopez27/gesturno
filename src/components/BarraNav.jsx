// Barra de navegación de abajo (trabajador y jefatura móvil)
import { NavLink } from 'react-router-dom'
import { House, CalendarDays, FileText, User, ShieldCheck } from 'lucide-react'

const menuTrabajador = [
  { ruta: '/inicio', texto: 'Inicio', Icono: House },
  { ruta: '/turnos', texto: 'Turnos', Icono: CalendarDays },
  { ruta: '/solicitudes', texto: 'Solicitudes', Icono: FileText },
  { ruta: '/perfil', texto: 'Perfil', Icono: User },
]

const menuJefatura = [
  { ruta: '/jefatura/bandeja', texto: 'Solicitudes', Icono: FileText },
  { ruta: '/jefatura/cobertura', texto: 'Cobertura', Icono: ShieldCheck },
  { ruta: '/', texto: 'Salir', Icono: User },
]

function BarraNav({ jefatura }) {
  const menu = jefatura ? menuJefatura : menuTrabajador
  return (
    <nav className="barra-nav" aria-label="Navegación principal">
      {menu.map(({ ruta, texto, Icono }) => (
        <NavLink key={ruta} to={ruta} end={ruta === '/'}>
          <Icono size={24} />
          {texto}
        </NavLink>
      ))}
    </nav>
  )
}

export default BarraNav
