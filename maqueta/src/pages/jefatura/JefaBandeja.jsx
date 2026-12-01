// Jefatura móvil: bandeja de solicitudes por revisar
import { Link } from 'react-router-dom'
import { ChevronRight, TriangleAlert, RefreshCw } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { textoFechas } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import Estado from '../../components/Estado'

function JefaBandeja() {
  const { solicitudes } = useApp()
  const pendientes = solicitudes.filter((s) => s.estado === 'Pendiente')
  const conAlerta = pendientes.filter((s) => s.alerta && !s.reemplazoAsignado)
  // Las que la jefatura ya respondió en esta sesión (tienen "Ahora" en el historial)
  const recientes = solicitudes.filter((s) => s.estado !== 'Pendiente' && s.historial.some((h) => h.fecha === 'Ahora'))

  const tarjeta = (s) => (
    <Link key={s.id} to={'/jefatura/solicitudes/' + s.id} className="tarjeta fila-item">
      <span className="avatar">{s.trabajadorId}</span>
      <span className="columna">
        <span style={{ fontSize: 15, fontWeight: 700 }}>{s.nombre}</span>
        <span style={{ fontSize: 14 }}>{s.tipo} · {textoFechas(s, true)}</span>
        {s.estado !== 'Pendiente' ? (
          <span><Estado estado={s.estado} /></span>
        ) : s.alerta && !s.reemplazoAsignado ? (
          <span className="alerta-texto"><TriangleAlert size={14} />Afecta la cobertura mínima</span>
        ) : (
          <span style={{ fontSize: 12, fontWeight: 700, color: '#1E6B2E' }}>Cobertura OK</span>
        )}
      </span>
      <ChevronRight size={20} style={{ alignSelf: 'center' }} />
    </Link>
  )

  return (
    <div className="movil">
      <Encabezado titulo="Solicitudes" subtitulo="Jefatura · Urgencias" oscuro sinCampana />
      <main className="contenido" style={{ paddingTop: 16 }}>
        <div className="dos-columnas" style={{ gap: 10 }}>
          <div className="tarjeta" style={{ padding: 14 }}>
            <div className="texto-gris" style={{ color: '#4A5A5E' }}>Pendientes</div>
            <div style={{ fontSize: 24, fontWeight: 700 }}>{pendientes.length}</div>
          </div>
          <div style={{ background: '#FFF4E5', border: '1px solid #F3C892', borderRadius: 14, padding: 14 }}>
            <div style={{ fontSize: 12, color: '#5C3300' }}>Afectan cobertura</div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#7A2E05' }}>{conAlerta.length}</div>
          </div>
        </div>

        <h2 className="etiqueta-seccion" style={{ marginTop: 8 }}>POR REVISAR</h2>
        {pendientes.map(tarjeta)}
        {pendientes.length === 0 && <p className="texto-gris">No hay solicitudes por revisar.</p>}

        {recientes.length > 0 && (
          <>
            <h2 className="etiqueta-seccion" style={{ marginTop: 8 }}>REVISADAS HOY</h2>
            {recientes.map(tarjeta)}
          </>
        )}

        <p className="texto-gris" style={{ display: 'flex', gap: 8, marginTop: 4 }}>
          <RefreshCw size={14} style={{ flexShrink: 0, marginTop: 1 }} />
          Las mismas solicitudes aparecen en la web. Lo que apruebes aquí se refleja allá al instante.
        </p>
      </main>
      <BarraNav jefatura />
    </div>
  )
}

export default JefaBandeja
