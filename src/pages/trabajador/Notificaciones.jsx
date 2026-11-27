// Lista de notificaciones (se pueden marcar como leídas)
import { useApp } from '../../context/AppContext'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import IconoNotificacion from '../../components/IconoNotificacion'

function Notificaciones() {
  const { notificaciones, sinLeer, marcarTodas, marcarLeida } = useApp()
  const todasLeidas = sinLeer === 0

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Notificaciones" volver="/inicio" />

      <div className="angosto" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px' }}>
        <h2 className="etiqueta-seccion">RECIENTES</h2>
        <button className="enlace-boton" onClick={() => marcarTodas(!todasLeidas)}>
          {todasLeidas ? 'Marcar como no leídas' : 'Marcar todas como leídas'}
        </button>
      </div>

      <ul className="angosto" style={{ listStyle: 'none', margin: 0, padding: 0, flex: 1 }}>
        {notificaciones.map((n) => (
          // Al tocar una notificación se marca como leída
          <li key={n.id} onClick={() => marcarLeida(n.id)}
            style={{ display: 'flex', gap: 14, padding: 16, borderBottom: '1px solid #E1E7E7', background: n.leida ? '#FFFFFF' : '#EAF5F2', cursor: 'pointer' }}>
            <IconoNotificacion icono={n.icono} />
            <div className="columna">
              <span style={{ fontSize: 14, fontWeight: 700 }}>{n.titulo}</span>
              <span style={{ fontSize: 13, color: '#3D4D52' }}>{n.texto}</span>
              <span className="texto-gris" style={{ marginTop: 4 }}>{n.hora}</span>
            </div>
            {!n.leida && (
              <span role="img" aria-label="Sin leer" style={{ width: 8, height: 8, borderRadius: 4, background: '#00705E', flexShrink: 0, marginTop: 6 }} />
            )}
          </li>
        ))}
      </ul>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default Notificaciones
