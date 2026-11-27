// Jefatura móvil: cobertura de hoy (solo consulta)
import { Link } from 'react-router-dom'
import { Sun, Sunset, Moon, TriangleAlert, Monitor } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { calcularCobertura } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'

const turnos = [
  { letra: 'M', Icono: Sun, fondo: '#FFF1C7', color: '#7A4D00' },
  { letra: 'T', Icono: Sunset, fondo: '#FFE2D1', color: '#7A2E05' },
  { letra: 'N', Icono: Moon, fondo: '#E3E6F8', color: '#26307A' },
]

function JefaCobertura() {
  const { datos } = useApp()
  const minimo = datos.minimoPorTurno
  const semana = datos.semanas[0]
  const cobertura = calcularCobertura(datos.equipo, 0)
  const hoy = 0 // lunes 30/11

  // Personas que trabajan hoy en un turno
  const personasEn = (letra) => datos.equipo.filter((p) => p.turnos[0][hoy] === letra).map((p) => p.nombre)
  const todoCubierto = turnos.every((t) => cobertura[hoy][t.letra] >= minimo)

  // Próximos días con algún turno bajo el mínimo
  const alertas = []
  for (let i = hoy + 1; i < 7; i++) {
    turnos.forEach((t) => {
      if (cobertura[i][t.letra] < minimo) {
        const dia = semana.dias[i].nombre
        alertas.push({ texto: dia.charAt(0).toUpperCase() + dia.slice(1) + ' · ' + datos.tiposTurno[t.letra].nombre, cantidad: cobertura[i][t.letra] })
      }
    })
  }

  return (
    <div className="movil">
      <Encabezado titulo="Cobertura" subtitulo="Jefatura · Urgencias" oscuro sinCampana />
      <main className="contenido" style={{ paddingTop: 18 }}>
        <div style={{ marginBottom: 4 }}>
          <p className="etiqueta-seccion">HOY · LUNES 30 DE NOVIEMBRE</p>
          <h2 style={{ fontSize: 22, fontWeight: 500, marginTop: 4 }}>
            {todoCubierto ? 'Todos los turnos cubiertos' : 'Hay turnos bajo el mínimo'}
          </h2>
        </div>

        {turnos.map(({ letra, Icono, fondo, color }) => {
          const cantidad = cobertura[hoy][letra]
          const tipo = datos.tiposTurno[letra]
          return (
            <div key={letra} className="tarjeta" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="icono-cuadro" style={{ width: 38, height: 38, borderRadius: 10, background: fondo, color }}><Icono size={20} /></span>
                <span className="columna" style={{ gap: 2 }}>
                  <b style={{ fontSize: 16 }}>{tipo.nombre}</b>
                  <span className="texto-chico">{tipo.horas}</span>
                </span>
                <span className={'num ' + (cantidad < minimo ? 'num-bajo' : 'num-ok')} style={{ padding: '0 10px' }}>
                  {cantidad} de {minimo}
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {personasEn(letra).map((nombre) => (
                  <span key={nombre} style={{ fontSize: 13, padding: '6px 10px', borderRadius: 16, background: '#F2F4F4' }}>{nombre}</span>
                ))}
              </div>
            </div>
          )
        })}

        <h3 className="etiqueta-seccion" style={{ marginTop: 8 }}>PRÓXIMAS ALERTAS</h3>
        {alertas.map((a) => (
          <div key={a.texto} className="aviso aviso-amarillo">
            <TriangleAlert size={20} style={{ flexShrink: 0 }} />
            <span><strong>{a.texto}</strong>{a.cantidad} de {minimo} personas asignadas</span>
          </div>
        ))}
        {alertas.length === 0 && <p className="texto-gris">No hay alertas para esta semana.</p>}

        <Link to="/jefatura/planificacion" className="tarjeta fila-item" style={{ alignItems: 'center' }}>
          <span className="icono-cuadro" style={{ width: 40, height: 40, borderRadius: 10 }}><Monitor size={20} /></span>
          <span className="columna">
            <b style={{ fontSize: 15 }}>Editar la planificación en la web</b>
            <span className="texto-gris">Armar rotaciones es más cómodo en el computador. Aquí solo puedes consultar.</span>
          </span>
        </Link>
      </main>
      <BarraNav jefatura />
    </div>
  )
}

export default JefaCobertura
