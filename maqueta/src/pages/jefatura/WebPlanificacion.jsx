// Web jefatura: tabla semanal de turnos con la fila de cobertura calculada
import { useState } from 'react'
import { ChevronLeft, ChevronRight, TriangleAlert, CircleCheck } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { calcularCobertura } from '../../data/utilidades'
import MenuWeb from '../../components/MenuWeb'

const nombresTurno = { M: 'mañana', T: 'tarde', N: 'noche' }

function WebPlanificacion() {
  const { datos } = useApp()
  const [publicado, setPublicado] = useState(false)
  const minimo = datos.minimoPorTurno
  const semana = datos.semanas[0]

  // Cuántas personas hay en cada turno, día por día
  const cobertura = calcularCobertura(datos.equipo, 0)

  // Armamos la lista de turnos que no llegan al mínimo
  const problemas = []
  cobertura.forEach((dia, i) => {
    ['M', 'T', 'N'].forEach((t) => {
      if (dia[t] < minimo) {
        problemas.push(`turno ${nombresTurno[t]} del ${semana.dias[i].nombre} tiene ${dia[t]} de ${minimo} personas`)
      }
    })
  })
  const diaBajo = (i) => ['M', 'T', 'N'].some((t) => cobertura[i][t] < minimo)

  return (
    <div className="web">
      <MenuWeb />
      <main className="web-principal">
        <div className="web-titulo">
          <div>
            <p className="texto-chico">Urgencias · Hospital San José</p>
            <h1>Planificación de turnos</h1>
          </div>
          <div className="web-botones">
            {/* Solo hay datos de una semana, por eso las flechas están desactivadas */}
            <div className="web-semana">
              <ChevronLeft size={18} color="#A9B5B8" />
              <span style={{ padding: '0 8px' }}>{semana.rango} · Semana 49</span>
              <ChevronRight size={18} color="#A9B5B8" />
            </div>
            <button className="boton boton-borde" title="Disponible en una próxima versión">Generar rotación</button>
            <button className="boton" onClick={() => setPublicado(true)}>{publicado ? 'Publicado' : 'Publicar cambios'}</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
          <span className={'estado ' + (publicado ? 'estado-Aprobada' : 'estado-Pendiente')} style={{ fontSize: 12 }}>
            {publicado ? 'Publicado ahora' : 'Cambios sin publicar'}
          </span>
          <span className="texto-chico">
            {publicado
              ? `Cambios publicados (simulación: la planificación aún no está conectada al servidor).`
              : 'Última publicación: 26/11/2026 · 16:15 por Carolina Rojas'}
          </span>
        </div>

        {problemas.length > 0 ? (
          <div className="aviso aviso-amarillo" role="alert" style={{ fontSize: 14 }}>
            <TriangleAlert size={22} style={{ flexShrink: 0 }} />
            <span>
              <strong style={{ fontSize: 15 }}>Cobertura bajo el mínimo</strong>
              El {problemas.join('; el ')}. Asigna a alguien antes de publicar.
            </span>
          </div>
        ) : (
          <div className="aviso aviso-exito"><CircleCheck size={20} />Todos los turnos cumplen el mínimo.</div>
        )}

        <div className="leyenda">
          <span><i className="turno-M" />Mañana 08–16</span>
          <span><i className="turno-T" />Tarde 14–22</span>
          <span><i className="turno-N" />Noche 22–06</span>
          <span><i className="turno-D" style={{ border: '1px solid #C9D2D4' }} />Descanso</span>
          <span style={{ marginLeft: 'auto' }}>Mínimo por turno: {minimo} personas</span>
        </div>

        <div className="tarjeta tabla">
          {/* Cabecera con los días */}
          <div className="tabla-fila tabla-cabecera" style={{ borderBottomColor: '#E1E7E7' }}>
            <div style={{ textAlign: 'left', padding: '14px 16px' }}>PERSONA</div>
            {semana.dias.map((d, i) => (
              <div key={i} style={{ background: diaBajo(i) ? '#FFF4E5' : 'transparent' }}>
                {d.dow}<b>{d.dia}</b>
              </div>
            ))}
          </div>

          {/* Una fila por persona */}
          {datos.equipo.map((persona) => (
            <div key={persona.id} className="tabla-fila">
              <div className="tabla-persona">
                <span className="avatar">{persona.id}</span>
                <span>
                  <b style={{ display: 'block' }}>{persona.nombre}</b>
                  <span className="texto-gris">{persona.cargo}</span>
                </span>
              </div>
              {persona.turnos[0].split('').map((letra, i) => (
                <div key={i} className={diaBajo(i) ? 'columna-baja' : ''}>
                  <div className={'celda turno-' + letra}>
                    {datos.tiposTurno[letra].nombre}
                    <small>{datos.tiposTurno[letra].corto}</small>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {/* Fila de cobertura: verde si cumple el mínimo, rojo si no */}
          <div className="tabla-fila fila-cobertura">
            <div className="tabla-persona">
              <span>
                <b style={{ display: 'block' }}>Cobertura</b>
                <span className="texto-gris">Mañana · Tarde · Noche</span>
              </span>
            </div>
            {cobertura.map((dia, i) => (
              <div key={i} className="numeros">
                {['M', 'T', 'N'].map((t) => (
                  <span key={t} className={'num ' + (dia[t] < minimo ? 'num-bajo' : 'num-ok')}>{dia[t]}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default WebPlanificacion
