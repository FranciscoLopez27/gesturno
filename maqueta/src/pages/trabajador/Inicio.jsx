// Pantalla de inicio del trabajador
import { Link, useNavigate } from 'react-router-dom'
import { Umbrella, Sun, Clock, ChevronRight, Plus } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import AvisoSinConexion from '../../components/AvisoSinConexion'
import IconoNotificacion from '../../components/IconoNotificacion'

function Inicio() {
  const { datos, solicitudes, notificaciones } = useApp()
  const online = useOnline()
  const navigate = useNavigate()
  const yo = datos.trabajador

  // Turno de hoy: primer día de la semana 49 de María
  const turnoHoy = datos.tiposTurno[datos.equipo[0].turnos[0][0]]
  const pendientes = solicitudes.filter((s) => s.trabajadorId === yo.id && s.estado === 'Pendiente').length

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Inicio" />
      {!online && <AvisoSinConexion />}

      <main className="contenido con-boton">
        <div style={{ marginBottom: 6 }}>
          <p className="etiqueta-seccion">LUNES, 30 DE NOVIEMBRE</p>
          <h2 style={{ fontSize: 26, fontWeight: 500, marginTop: 4 }}>Hola, {yo.primerNombre}</h2>
        </div>

        {/* En el computador estas tres tarjetas quedan una al lado de la otra */}
        <div className="grilla">
        <Link to="/perfil" className="tarjeta tarjeta-enlace">
          <span className="icono-cuadro"><Umbrella size={22} /></span>
          <span className="columna">
            <span className="texto-chico">Saldo de vacaciones</span>
            <span className="texto-fuerte">{yo.saldoVacaciones} días hábiles</span>
          </span>
        </Link>

        <Link to="/turnos" className="tarjeta tarjeta-enlace">
          <span className="icono-cuadro" style={{ background: '#FFEBDD', color: '#C2410C' }}><Sun size={22} /></span>
          <span className="columna">
            <span className="texto-chico">Tu turno de hoy · lunes 30/11</span>
            <span className="texto-fuerte">Turno {turnoHoy.nombre.toLowerCase()} · {turnoHoy.horas}</span>
          </span>
          <ChevronRight size={20} />
        </Link>

        <Link to="/solicitudes" className="tarjeta tarjeta-enlace">
          <span className="icono-cuadro" style={{ background: '#FFF1D6', color: '#9A5200' }}><Clock size={22} /></span>
          <span className="columna">
            <span className="texto-chico">Solicitudes pendientes</span>
            <span className="texto-fuerte">{pendientes} {pendientes === 1 ? 'solicitud' : 'solicitudes'}</span>
          </span>
          <ChevronRight size={20} />
        </Link>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
          <h3 style={{ fontSize: 16, fontWeight: 500 }}>Actividad reciente</h3>
          <Link to="/notificaciones" className="enlace-boton">Ver todo</Link>
        </div>
        <div className="tarjeta">
          {notificaciones.slice(0, 2).map((n, i) => (
            <div key={n.id} style={{ display: 'flex', gap: 14, padding: 16, borderTop: i > 0 ? '1px solid #E6EBEB' : 'none' }}>
              <IconoNotificacion icono={n.icono} redondo />
              <div className="columna">
                <span style={{ fontSize: 14, fontWeight: 700 }}>{n.titulo}</span>
                <span className="texto-chico">{n.texto}</span>
                <span className="texto-gris" style={{ marginTop: 4 }}>{n.hora}</span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Sin conexión no se pueden enviar solicitudes */}
      <button className="boton-flotante" disabled={!online} onClick={() => navigate('/nueva')}
        title={online ? '' : 'Necesitas conexión para enviar solicitudes'}>
        <Plus size={20} /> Nueva solicitud
      </button>
      <BarraNav />
    </div>
  )
}

export default Inicio
