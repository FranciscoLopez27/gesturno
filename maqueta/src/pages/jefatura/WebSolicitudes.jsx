// Web jefatura: lista de solicitudes y detalle para aprobar o rechazar
import { useState } from 'react'
import { TriangleAlert, CircleCheck, Bell } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { textoFechas } from '../../data/utilidades'
import MenuWeb from '../../components/MenuWeb'
import Estado from '../../components/Estado'

const filtros = { Pendientes: 'Pendiente', Aprobadas: 'Aprobada', Rechazadas: 'Rechazada', Todas: null }

function WebSolicitudes() {
  const { solicitudes, decidirSolicitud, asignarReemplazo } = useApp()
  const [filtro, setFiltro] = useState('Pendientes')
  const [seleccionada, setSeleccionada] = useState(solicitudes[0]?.id)

  const lista = solicitudes.filter((s) => filtros[filtro] === null || s.estado === filtros[filtro])
  const pendientes = solicitudes.filter((s) => s.estado === 'Pendiente').length
  // La solicitud que se ve en el detalle
  // (si todavía no se elige ninguna, se muestra la primera de la lista)
  const sel = solicitudes.find((s) => s.id === seleccionada) || lista[0]

  // Al cambiar de filtro, se selecciona la primera solicitud de esa lista
  function cambiarFiltro(nombre) {
    setFiltro(nombre)
    const primera = solicitudes.find((s) => filtros[nombre] === null || s.estado === filtros[nombre])
    setSeleccionada(primera?.id)
  }
  const hayAlerta = sel && sel.alerta && !sel.reemplazoAsignado

  return (
    <div className="web">
      <MenuWeb />
      <main className="web-principal">
        <div>
          <p className="texto-chico">Urgencias · Hospital San José</p>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>Aprobación de solicitudes</h1>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {Object.keys(filtros).map((nombre) => (
            <button key={nombre} className={'chip' + (filtro === nombre ? ' activo' : '')} onClick={() => cambiarFiltro(nombre)}>
              {nombre === 'Pendientes' ? 'Pendientes · ' + pendientes : nombre}
            </button>
          ))}
        </div>

        <div className="web-solicitudes">
          <ul className="web-lista" aria-label="Solicitudes">
            {lista.map((s) => (
              <li key={s.id}>
                <button className={sel && sel.id === s.id ? 'activo' : ''} onClick={() => setSeleccionada(s.id)}>
                  <span className="avatar">{s.trabajadorId}</span>
                  <span className="columna">
                    <span style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <b style={{ fontSize: 15 }}>{s.nombre}</b>
                      <Estado estado={s.estado} />
                    </span>
                    <span style={{ fontSize: 13 }}>{s.tipo} · {textoFechas(s, true)}</span>
                    {s.alerta && !s.reemplazoAsignado && s.estado === 'Pendiente' && (
                      <span className="alerta-texto"><TriangleAlert size={14} />Afecta la cobertura mínima</span>
                    )}
                  </span>
                </button>
              </li>
            ))}
            {lista.length === 0 && <p className="texto-gris">No hay solicitudes en este estado.</p>}
          </ul>

          {sel && (
            <section className="tarjeta web-detalle" aria-label="Detalle de la solicitud">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span className="avatar" style={{ width: 48, height: 48, borderRadius: 24, fontSize: 15 }}>{sel.trabajadorId}</span>
                  <div>
                    <h2 style={{ fontSize: 20 }}>{sel.tipo}</h2>
                    <span className="texto-chico">{sel.nombre} · {sel.cargo}</span>
                  </div>
                </div>
                <Estado estado={sel.estado} />
              </div>

              <dl className="datos" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
                <div><dt>Fechas</dt><dd>{textoFechas(sel, true)}</dd></div>
                <div><dt>Duración</dt><dd>{sel.duracion}</dd></div>
                <div><dt>Saldo actual</dt><dd>{sel.saldo}</dd></div>
                <div><dt>Enviada desde</dt><dd>{sel.canal}</dd></div>
              </dl>

              {sel.comentario && (
                <div>
                  <div className="texto-gris">Comentario del trabajador</div>
                  <div style={{ fontSize: 14, marginTop: 4 }}>{sel.comentario}</div>
                </div>
              )}

              {/* Alerta de cobertura: solo mientras está pendiente */}
              {sel.estado === 'Pendiente' && (hayAlerta ? (
                <div className="aviso aviso-amarillo" role="alert" style={{ fontSize: 14, flexWrap: 'wrap' }}>
                  <TriangleAlert size={22} style={{ flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>
                    <strong style={{ fontSize: 15 }}>Alerta de cobertura</strong>
                    {sel.alerta}<br />
                    Sugerencia: {sel.reemplazo.nombre} tiene descanso ese día.
                  </span>
                  <button className="boton boton-borde" style={{ width: 'auto', height: 40, padding: '0 14px', fontSize: 14 }} onClick={() => asignarReemplazo(sel.id)}>
                    Asignar a {sel.reemplazo.nombre}
                  </button>
                </div>
              ) : (
                <div className="aviso aviso-exito">
                  <CircleCheck size={20} style={{ flexShrink: 0 }} />
                  <span>
                    {sel.reemplazoAsignado
                      ? `Cobertura cubierta: ${sel.reemplazo.nombre} toma el turno ${sel.reemplazo.turno}.`
                      : 'La cobertura se mantiene sobre el mínimo.'}
                  </span>
                </div>
              ))}

              <div>
                <h3 style={{ fontSize: 15, marginBottom: 12 }}>Historial</h3>
                <ol className="historial">
                  {sel.historial.map((h, i) => (
                    <li key={i}>
                      <span className="punto" />
                      <span style={{ fontSize: 14, flex: 1 }}>{h.titulo} · {h.detalle}</span>
                      <span className="texto-gris">{h.fecha}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {sel.estado === 'Pendiente' ? (
                <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                  <button className="boton boton-peligro" style={{ width: 160 }} onClick={() => decidirSolicitud(sel.id, 'Rechazada', 'la web')}>Rechazar</button>
                  <button className="boton" style={{ width: 200 }} onClick={() => decidirSolicitud(sel.id, 'Aprobada', 'la web')}>Aprobar solicitud</button>
                </div>
              ) : (
                <div className="aviso aviso-oscuro" role="status">
                  <Bell size={20} style={{ flexShrink: 0 }} />
                  <span>Se envió una notificación push a {sel.nombre} y su calendario se actualizó en la app.</span>
                </div>
              )}
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default WebSolicitudes
