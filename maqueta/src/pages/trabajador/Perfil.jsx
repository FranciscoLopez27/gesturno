// Perfil del trabajador
import { Link, useNavigate } from 'react-router-dom'
import { MapPin, UserRound, Smartphone, CircleHelp, ChevronRight, LogOut } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'

function Perfil() {
  const { datos, setRol } = useApp()
  const navigate = useNavigate()
  const yo = datos.trabajador
  // Porcentaje del círculo de vacaciones (6 de 15)
  const porcentaje = (yo.saldoVacaciones / yo.vacacionesAnuales) * 100

  function cerrarSesion() {
    setRol(null)
    navigate('/')
  }

  const opciones = [
    { Icono: UserRound, titulo: 'Mis datos', texto: 'Información personal y de contacto', ruta: null },
    { Icono: Smartphone, titulo: 'Instalar app en este dispositivo', texto: 'Acceso rápido desde tu pantalla de inicio', ruta: '/instalar' },
    { Icono: CircleHelp, titulo: 'Ayuda', texto: 'Preguntas frecuentes y soporte', ruta: null },
  ]

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Perfil" />
      <main className="contenido angosto" style={{ gap: 16, paddingTop: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center' }}>
          <span style={{ width: 76, height: 76, borderRadius: 38, background: '#00705E', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700 }}>
            {yo.id}
          </span>
          <h2 style={{ marginTop: 8, fontSize: 22, fontWeight: 500 }}>{yo.nombre}</h2>
          <p style={{ fontSize: 15, color: '#3D4D52' }}>{yo.cargo} · {yo.area}</p>
          <p className="texto-gris" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
            <MapPin size={14} /> {yo.lugar}
          </p>
        </div>

        <div style={{ background: '#00705E', color: '#FFFFFF', borderRadius: 16, padding: '18px 18px 18px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 14 }}>Saldo de vacaciones</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
              <span style={{ fontSize: 36, fontWeight: 700, lineHeight: 1 }}>{yo.saldoVacaciones}</span>
              <span style={{ fontSize: 13 }}>días hábiles disponibles</span>
            </div>
          </div>
          {/* Círculo simple hecho con un degradado */}
          <div role="img" aria-label={yo.saldoVacaciones + ' de ' + yo.vacacionesAnuales + ' días disponibles'}
            style={{ width: 56, height: 56, borderRadius: 28, background: `conic-gradient(#FFFFFF ${porcentaje}%, rgba(255,255,255,0.25) 0)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 46, height: 46, borderRadius: 23, background: '#00705E', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', lineHeight: 1 }}>
              <b style={{ fontSize: 16 }}>{yo.saldoVacaciones}</b>
              <span style={{ fontSize: 9 }}>de {yo.vacacionesAnuales}</span>
            </span>
          </div>
        </div>

        <nav className="tarjeta">
          {opciones.map(({ Icono, titulo, texto, ruta }, i) => {
            const contenido = (
              <>
                <span className="icono-cuadro" style={{ width: 40, height: 40, borderRadius: 10 }}><Icono size={20} /></span>
                <span className="columna">
                  <span style={{ fontSize: 15, fontWeight: 700 }}>{titulo}</span>
                  <span className="texto-gris">{texto}</span>
                </span>
                <ChevronRight size={20} />
              </>
            )
            const estilo = { borderTop: i > 0 ? '1px solid #E6EBEB' : 'none', alignItems: 'center' }
            return ruta ? (
              <Link key={titulo} to={ruta} className="fila-item" style={estilo}>{contenido}</Link>
            ) : (
              <div key={titulo} className="fila-item" style={{ ...estilo, opacity: 0.6 }} title="Disponible en una próxima versión">{contenido}</div>
            )
          })}
        </nav>

        <button className="boton boton-peligro" onClick={cerrarSesion}>
          <LogOut size={20} /> Cerrar sesión
        </button>
        <p className="texto-gris" style={{ textAlign: 'center' }}>GesTurno · Versión 1.0.0</p>
      </main>
      <BarraNav />
    </div>
  )
}

export default Perfil
