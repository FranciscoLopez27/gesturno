// Jefatura móvil: revisar una solicitud (asignar reemplazo, aprobar o rechazar)
import { Link, useParams, Navigate } from 'react-router-dom'
import { TriangleAlert, CircleCheck, Bell, History } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { textoFechas } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import Estado from '../../components/Estado'

function JefaDetalle() {
  const { id } = useParams()
  const { solicitudes, decidirSolicitud, asignarReemplazo } = useApp()
  const s = solicitudes.find((sol) => sol.id === id)
  if (!s) return <Navigate to="/jefatura/bandeja" />

  const pendiente = s.estado === 'Pendiente'
  const mensaje = s.estado === 'Aprobada'
    ? `Solicitud aprobada. ${s.nombre} recibió una notificación push y su calendario se actualizó.`
    : `Solicitud rechazada. ${s.nombre} recibió una notificación push con la respuesta.`

  return (
    <div className="movil">
      <Encabezado titulo="Revisar solicitud" volver="/jefatura/bandeja" oscuro />
      <main className="contenido" style={{ paddingTop: 18 }}>
        <div className="tarjeta" style={{ padding: 18, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="avatar" style={{ width: 44, height: 44, borderRadius: 22 }}>{s.trabajadorId}</span>
            <div className="columna">
              <h2 style={{ fontSize: 18 }}>{s.tipo}</h2>
              <span className="texto-chico">{s.nombre} · {s.cargo}</span>
            </div>
            <Estado estado={s.estado} />
          </div>
          <dl className="datos">
            <div><dt>Fechas</dt><dd>{textoFechas(s, true)}</dd></div>
            <div><dt>Duración</dt><dd>{s.duracion}</dd></div>
            <div><dt>Saldo actual</dt><dd>{s.saldo}</dd></div>
            <div><dt>Enviada</dt><dd>{s.enviada} · {s.canal}</dd></div>
          </dl>
          {s.comentario && (
            <div style={{ borderTop: '1px solid #E6EBEB', paddingTop: 14 }}>
              <div className="texto-gris">Comentario</div>
              <div style={{ fontSize: 14, marginTop: 4 }}>{s.comentario}</div>
            </div>
          )}
        </div>

        {/* Alerta de cobertura con botón para asignar reemplazo */}
        {pendiente && s.alerta && !s.reemplazoAsignado && (
          <div className="aviso aviso-amarillo" role="alert" style={{ flexDirection: 'column', fontSize: 14 }}>
            <div style={{ display: 'flex', gap: 12 }}>
              <TriangleAlert size={22} style={{ flexShrink: 0 }} />
              <span><strong style={{ fontSize: 15 }}>Alerta de cobertura</strong>{s.alerta.replace('Si apruebas, el', 'El').replace('queda con', 'quedaría con')}</span>
            </div>
            <button className="boton" style={{ height: 44, fontSize: 14, background: '#FFFFFF', color: '#9A3412', border: '1.5px solid #C2410C' }}
              onClick={() => asignarReemplazo(s.id)}>
              Asignar a {s.reemplazo.nombre} (descanso ese día)
            </button>
          </div>
        )}

        {s.reemplazoAsignado && (
          <div className="aviso aviso-exito" role="status" style={{ fontSize: 14 }}>
            <CircleCheck size={20} style={{ flexShrink: 0 }} />
            <span>Cobertura cubierta: {s.reemplazo.nombre} toma el turno {s.reemplazo.turno}.</span>
          </div>
        )}

        {!pendiente && (
          <div className="aviso aviso-oscuro" role="status" style={{ fontSize: 14 }}>
            <Bell size={20} style={{ flexShrink: 0 }} />
            <span>{mensaje}</span>
          </div>
        )}

        <Link to="/jefatura/aprobaciones" className="texto-chico" style={{ display: 'flex', gap: 8, alignItems: 'center', textDecoration: 'none', padding: '4px 2px' }}>
          <History size={16} /> Ver historial completo en la web
        </Link>
      </main>

      {pendiente ? (
        <div className="acciones-abajo">
          <button className="boton boton-peligro" onClick={() => decidirSolicitud(s.id, 'Rechazada', 'el celular')}>Rechazar</button>
          <button className="boton" style={{ fontSize: 15 }} onClick={() => decidirSolicitud(s.id, 'Aprobada', 'el celular')}>Aprobar</button>
        </div>
      ) : (
        <div className="acciones-abajo">
          <Link to="/jefatura/bandeja" className="boton" style={{ fontSize: 15 }}>Volver a solicitudes</Link>
        </div>
      )}
    </div>
  )
}

export default JefaDetalle
