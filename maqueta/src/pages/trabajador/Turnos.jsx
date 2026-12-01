// Mis turnos: calendario semanal con botones para cambiar de semana
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Sun, Sunset, Moon, Coffee, TreePalm } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import AvisoSinConexion from '../../components/AvisoSinConexion'

const iconos = { M: Sun, T: Sunset, N: Moon, D: Coffee, V: TreePalm }

function Turnos() {
  const { datos, solicitudes } = useApp()
  const online = useOnline()
  const [semana, setSemana] = useState(0)

  const info = datos.semanas[semana]
  const misTurnos = datos.equipo[0].turnos[semana] // María es la primera del equipo

  // Las vacaciones muestran el estado de la solicitud (cambia si la jefatura la aprueba)
  const vacaciones = solicitudes.find((s) => s.id === info.solicitudVacaciones)
  let textoVacaciones = 'Solicitud en revisión'
  if (vacaciones && vacaciones.estado === 'Aprobada') textoVacaciones = 'Vacaciones aprobadas'
  if (vacaciones && vacaciones.estado === 'Rechazada') textoVacaciones = 'Solicitud rechazada'

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Mis turnos" />
      {!online && <AvisoSinConexion />}

      <main className="contenido" style={{ gap: 10, paddingTop: 16 }}>
        <div className="tarjeta semana-nav">
          <button aria-label="Semana anterior" onClick={() => setSemana(semana - 1)} disabled={semana === 0}>
            <ChevronLeft size={22} />
          </button>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{info.rango}</div>
            <div className="texto-gris">{info.etiqueta}</div>
          </div>
          <button aria-label="Semana siguiente" onClick={() => setSemana(semana + 1)} disabled={semana === datos.semanas.length - 1}>
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="grilla">
        {info.dias.map((dia, i) => {
          const letra = misTurnos[i]
          const turno = datos.tiposTurno[letra]
          const Icono = iconos[letra]
          const esHoy = semana === 0 && i === 0
          const nota = info.notas[i]
          return (
            <div key={i} className={'dia' + (esHoy ? ' hoy' : '')}>
              <div className="dia-fecha">
                <strong>{dia.dow}</strong>
                <b>{dia.dia}</b>
                {dia.mes}
              </div>
              <div className="dia-turno">
                <Icono size={22} color="#00705E" />
                <div className="columna" style={{ gap: 3 }}>
                  <span style={{ fontSize: 16, fontWeight: 700 }}>{turno.nombre}</span>
                  <span style={{ fontSize: 14, color: '#4A5A5E' }}>{letra === 'V' ? textoVacaciones : turno.horas}</span>
                  {nota && <span className="nota">{nota}</span>}
                </div>
              </div>
              {esHoy && <span className="marca-hoy">HOY</span>}
            </div>
          )
        })}
        </div>

        {!online && (
          <div className="aviso aviso-punteado" style={{ marginTop: 6 }}>
            Sin conexión solo puedes consultar tus turnos. Para enviar solicitudes o ver cambios nuevos, conéctate a internet.
          </div>
        )}
      </main>
      <BarraNav />
    </div>
  )
}

export default Turnos
