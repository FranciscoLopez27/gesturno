// Mis solicitudes: lista con filtros por estado
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ChevronRight, Plus } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import { textoFechas } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'
import Estado from '../../components/Estado'
import IconoTipo from '../../components/IconoTipo'

// Texto del botón de filtro -> estado que muestra
const filtros = { Todas: null, Pendientes: 'Pendiente', Aprobadas: 'Aprobada', Rechazadas: 'Rechazada' }

function Solicitudes() {
  const { datos, solicitudes } = useApp()
  const online = useOnline()
  const navigate = useNavigate()
  const [filtro, setFiltro] = useState('Todas')

  // Solo las solicitudes de María, filtradas por estado
  const mias = solicitudes.filter((s) => s.trabajadorId === datos.trabajador.id)
  const lista = mias.filter((s) => filtros[filtro] === null || s.estado === filtros[filtro])

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Mis solicitudes" />

      <div className="filtros" role="group" aria-label="Filtrar por estado">
        {Object.keys(filtros).map((nombre) => (
          <button key={nombre} className={'chip' + (filtro === nombre ? ' activo' : '')}
            aria-pressed={filtro === nombre} onClick={() => setFiltro(nombre)}>
            {nombre}
          </button>
        ))}
      </div>

      <main className="contenido con-boton" style={{ gap: 10, paddingTop: 12 }}>
        <div className="grilla">
        {lista.map((s) => (
          <Link key={s.id} to={'/solicitudes/' + s.id} className="tarjeta fila-item">
            <span className="icono-cuadro" style={{ width: 38, height: 38, borderRadius: 10 }}>
              <IconoTipo tipo={s.tipo} />
            </span>
            <div className="columna" style={{ gap: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span style={{ fontSize: 16, fontWeight: 700 }}>{s.tipo}</span>
                <Estado estado={s.estado} />
              </div>
              <span style={{ fontSize: 14, color: '#2B3A3E' }}>{textoFechas(s)}</span>
              <span className="texto-gris">{s.duracion}</span>
            </div>
            <ChevronRight size={20} style={{ alignSelf: 'center' }} />
          </Link>
        ))}
        </div>

        {lista.length === 0 && (
          <p className="texto-gris" style={{ marginTop: 40, textAlign: 'center', fontSize: 14 }}>
            No tienes solicitudes en este estado.
          </p>
        )}
      </main>

      <button className="boton-flotante" disabled={!online} onClick={() => navigate('/nueva')}>
        <Plus size={20} /> Nueva
      </button>
      <BarraNav />
    </div>
  )
}

export default Solicitudes
