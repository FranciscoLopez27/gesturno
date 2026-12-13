// Confirmación después de enviar una solicitud
import { Link, useLocation } from 'react-router-dom'
import { Check } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { textoFechas } from '../../data/utilidades'
import Estado from '../../components/Estado'
import BarraNav from '../../components/BarraNav'

function SolicitudEnviada() {
  const { solicitudes } = useApp()
  const location = useLocation()
  // Buscamos la solicitud recién creada (o mostramos la primera de la lista)
  const s = solicitudes.find((sol) => sol.id === location.state?.id) || solicitudes[0]

  const filas = [
    ['Tipo', s.tipo],
    ['Fechas', textoFechas(s)],
    ['Duración', s.duracion],
  ]

  return (
    <div className="movil trabajador">
      <div className="contenido angosto" style={{ padding: '80px 24px 40px', gap: 0 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, textAlign: 'center' }}>
        <span style={{ width: 88, height: 88, borderRadius: 44, background: '#DDF0EC', color: '#00705E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Check size={44} strokeWidth={2.5} />
        </span>
        <h1 style={{ marginTop: 10, fontSize: 24, fontWeight: 700 }}>¡Solicitud enviada!</h1>
        <p style={{ fontSize: 15, lineHeight: 1.5, color: '#3D4D52', maxWidth: 300 }}>
          Tu jefatura recibió la solicitud. Verás la respuesta en Mis Solicitudes cuando sea aprobada o rechazada.
        </p>
      </div>

      <div className="tarjeta" style={{ marginTop: 32, padding: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filas.map(([nombre, valor]) => (
          <div key={nombre} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 }}>
            <span style={{ color: '#5B6770' }}>{nombre}</span>
            <b>{valor}</b>
          </div>
        ))}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14 }}>
          <span style={{ color: '#5B6770' }}>Estado</span>
          <Estado estado={s.estado} />
        </div>
      </div>

      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 32 }}>
        <Link to="/solicitudes" className="boton">Ver mis solicitudes</Link>
        <Link to="/inicio" className="boton boton-borde">Volver al inicio</Link>
      </div>
      </div>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default SolicitudEnviada
