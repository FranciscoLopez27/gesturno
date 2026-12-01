// Barra de navegación del trabajador y de la jefatura móvil.
// En el celular va abajo. En el computador (trabajador) se transforma en un menú lateral.
// "soloEscritorio" se usa en pantallas que en el celular no llevan barra (por ejemplo, el detalle).
import { NavLink } from 'react-router-dom'
import { House, CalendarDays, FileText, User, ShieldCheck, Bell } from 'lucide-react'
import { useApp } from '../context/AppContext'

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

function BarraNav({ jefatura, soloEscritorio }) {
  const { datos } = useApp()
  const menu = jefatura ? menuJefatura : menuTrabajador
  const clase = 'barra-nav' + (soloEscritorio ? ' solo-escritorio' : '')

  return (
    <nav className={clase} aria-label="Navegación principal">
      {/* Logo: solo se ve en el menú lateral del computador */}
      {!jefatura && (
        <div className="menu-marca">
          <span className="logo">GT</span>
          <span>
            <b>GesTurno</b>
            <small>Tus turnos y permisos</small>
          </span>
        </div>
      )}

      {menu.map(({ ruta, texto, Icono }) => (
        <NavLink key={ruta} to={ruta} end={ruta === '/'}>
          <Icono size={24} />
          {texto}
        </NavLink>
      ))}

      {/* Notificaciones y usuario: también solo en el computador */}
      {!jefatura && (
        <>
          <NavLink to="/notificaciones" className="menu-extra"><Bell size={24} />Notificaciones</NavLink>
          <div className="menu-usuario">
            <span className="avatar">{datos.trabajador.id}</span>
            <span>
              <b>{datos.trabajador.nombre}</b>
              <small>{datos.trabajador.cargo} · {datos.trabajador.area}</small>
            </span>
          </div>
        </>
      )}
    </nav>
  )
}

export default BarraNav
