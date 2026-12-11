// Detalle de una solicitud con su historial de cambios
import { useParams, useNavigate, Navigate } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import Estado from '../../components/Estado'
import IconoTipo from '../../components/IconoTipo'

function DetalleSolicitud() {
  const { id } = useParams()
  const { solicitudes, cancelarSolicitud } = useApp()
  const navigate = useNavigate()
  const s = solicitudes.find((sol) => sol.id === id)

  // Si la solicitud no existe (por ejemplo, se canceló), volvemos a la lista
  if (!s) return <Navigate to="/solicitudes" />

  async function cancelar() {
    await cancelarSolicitud(s.id)
    navigate('/solicitudes')
  }

  // El historial se muestra del más nuevo al más antiguo
  const historial = [...s.historial].reverse()

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Detalle de solicitud" volver="/solicitudes" />
      <main className="contenido angosto" style={{ gap: 14 }}>
        <div className="tarjeta" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="icono-cuadro"><IconoTipo tipo={s.tipo} size={22} /></span>
            <div className="columna">
              <h2 style={{ fontSize: 18, fontWeight: 700 }}>{s.tipo}</h2>
              <span className="texto-gris" style={{ fontSize: 13 }}>N.º {s.id}</span>
            </div>
            <Estado estado={s.estado} />
          </div>
          <dl className="datos">
            <div><dt>Desde</dt><dd>{s.desdeLargo}</dd></div>
            <div><dt>Hasta</dt><dd>{s.hastaLargo}</dd></div>
            <div><dt>Duración</dt><dd>{s.duracion}</dd></div>
            <div><dt>Saldo si se aprueba</dt><dd>{s.saldoSiAprueba}</dd></div>
          </dl>
          {s.comentario && (
            <div style={{ borderTop: '1px solid #E6EBEB', paddingTop: 14 }}>
              <div className="texto-gris">Tu comentario</div>
              <div style={{ fontSize: 14, marginTop: 4 }}>{s.comentario}</div>
            </div>
          )}
        </div>

        <div className="tarjeta" style={{ padding: 18 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Historial</h3>
          <ol className="historial">
            {historial.map((h, i) => (
              <li key={i}>
                <span className={'punto' + (i === 0 && s.estado === 'Pendiente' ? ' actual' : '')} />
                <div className="columna" style={{ gap: 3 }}>
                  <span style={{ fontSize: 14, fontWeight: 700 }}>{h.titulo}</span>
                  <span style={{ fontSize: 13, color: '#3D4D52' }}>{h.detalle}</span>
                  <span className="texto-gris">{h.fecha}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="texto-gris" style={{ display: 'flex', gap: 8 }}>
          <Lock size={14} style={{ flexShrink: 0, marginTop: 1 }} />
          Cada cambio queda registrado con fecha y autor. Solo tú y tu jefatura pueden ver esta solicitud.
        </p>

        {/* Solo se puede cancelar mientras está pendiente */}
        {s.estado === 'Pendiente' && (
          <button className="boton boton-peligro" onClick={cancelar}>Cancelar solicitud</button>
        )}
      </main>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default DetalleSolicitud
