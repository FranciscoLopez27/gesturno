// Mis turnos: los próximos turnos del trabajador, tal como los asignó la jefatura en el sistema.
// Se guardan en el teléfono, así que se pueden consultar sin conexión.
import { Sun, Sunset, Moon } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import { fechaDesdeISO, hora } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import AvisoSinConexion from '../../components/AvisoSinConexion'

// Ícono según la jornada que viene de la API ("manana", "tarde" o "noche")
const iconos = { manana: Sun, tarde: Sunset, noche: Moon }

function Turnos() {
  const { turnos } = useApp()
  const online = useOnline()
  const hoy = new Date().toDateString()

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Mis turnos" />
      {!online && <AvisoSinConexion />}

      <main className="contenido" style={{ gap: 10, paddingTop: 16 }}>
        <div className="grilla">
          {turnos.map((t) => {
            const fecha = fechaDesdeISO(t.fecha)
            const Icono = iconos[t.jornada] || Sun
            const esHoy = fecha.toDateString() === hoy
            const dow = fecha.toLocaleDateString('es-CL', { weekday: 'short' }).replace('.', '').toUpperCase()
            const mes = fecha.toLocaleDateString('es-CL', { month: 'short' }).replace('.', '').toUpperCase()
            return (
              <div key={t.id} className={'dia' + (esHoy ? ' hoy' : '')}>
                <div className="dia-fecha">
                  <strong>{dow}</strong>
                  <b>{String(fecha.getDate()).padStart(2, '0')}</b>
                  {mes}
                </div>
                <div className="dia-turno">
                  <Icono size={22} color="#00705E" />
                  <div className="columna" style={{ gap: 3 }}>
                    <span style={{ fontSize: 16, fontWeight: 700 }}>{t.jornada_texto}</span>
                    <span style={{ fontSize: 14, color: '#4A5A5E' }}>{hora(t.hora_inicio)} – {hora(t.hora_termino)}</span>
                    {t.observacion && <span className="nota">{t.observacion}</span>}
                  </div>
                </div>
                {esHoy && <span className="marca-hoy">HOY</span>}
              </div>
            )
          })}
        </div>

        {turnos.length === 0 && (
          <p className="texto-gris" style={{ marginTop: 40, textAlign: 'center', fontSize: 14 }}>
            No tienes turnos asignados desde hoy en adelante.
          </p>
        )}

        {!online && (
          <div className="aviso aviso-punteado" style={{ marginTop: 6 }}>
            Sin conexión solo puedes consultar los turnos guardados. Para enviar solicitudes o ver cambios nuevos, conéctate a internet.
          </div>
        )}
      </main>
      <BarraNav />
    </div>
  )
}

export default Turnos
