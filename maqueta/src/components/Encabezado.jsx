// Barra verde de arriba.
// Si recibe "volver", muestra una flecha para regresar. Si no, muestra el logo y la campana.
import { Link } from 'react-router-dom'
import { Bell, ChevronLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'
import useOnline from '../hooks/useOnline'

function Encabezado({ titulo, volver, subtitulo, oscuro, sinCampana }) {
  const { sinLeer } = useApp()
  const online = useOnline()
  const clase = 'encabezado' + (oscuro ? ' oscuro' : '')

  if (volver) {
    return (
      <header className={clase}>
        <Link to={volver} className="boton-icono" aria-label="Volver">
          <ChevronLeft size={26} />
        </Link>
        <h1 className="titulo-centro">{titulo}</h1>
      </header>
    )
  }

  return (
    <header className={clase}>
      <span className="logo-gt" aria-hidden="true">GT</span>
      <h1 style={{ textAlign: 'center' }}>
        {titulo}
        {subtitulo && <span className="subtitulo">{subtitulo}</span>}
      </h1>
      {sinCampana ? (
        <span className="boton-icono apagado"><Bell size={24} /></span>
      ) : online ? (
        <Link to="/notificaciones" className="boton-icono" aria-label={'Notificaciones, ' + sinLeer + ' sin leer'}>
          <Bell size={24} />
          {sinLeer > 0 && <span className="contador">{sinLeer}</span>}
        </Link>
      ) : (
        <span className="boton-icono apagado" aria-label="Notificaciones no disponibles sin conexión">
          <Bell size={24} />
        </span>
      )}
    </header>
  )
}

export default Encabezado
