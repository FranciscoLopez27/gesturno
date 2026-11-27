// Instrucciones para instalar la app en el celular (pestañas iPhone / Android)
import { useState } from 'react'
import { Info } from 'lucide-react'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'

const pasos = {
  iphone: [
    { titulo: 'Abre GesTurno en Safari', texto: 'Ingresa con tu usuario como siempre.' },
    { titulo: 'Toca Compartir', texto: 'El ícono del cuadrado con la flecha hacia arriba.' },
    { titulo: 'Elige «Agregar a inicio»', texto: 'Confirma y aparecerá el ícono de GesTurno.' },
  ],
  android: [
    { titulo: 'Abre GesTurno en Chrome', texto: 'Ingresa con tu usuario como siempre.' },
    { titulo: 'Toca el menú ⋮', texto: 'Arriba a la derecha del navegador.' },
    { titulo: 'Elige «Instalar aplicación»', texto: 'Confirma y aparecerá el ícono de GesTurno.' },
  ],
}

function InstalarApp() {
  const [sistema, setSistema] = useState('iphone')

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Instalar app" volver="/perfil" />
      <main className="contenido angosto" style={{ gap: 16 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, textAlign: 'center', padding: '4px 8px' }}>
          <span style={{ width: 64, height: 64, borderRadius: 16, background: '#00705E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="logo-gt" style={{ width: 32, height: 28, borderWidth: 3, fontSize: 12, color: '#FFFFFF' }}>GT</span>
          </span>
          <h2 style={{ marginTop: 4, fontSize: 19, fontWeight: 700 }}>GesTurno en tu pantalla de inicio</h2>
          <p style={{ fontSize: 14, lineHeight: 1.5, color: '#3D4D52' }}>
            Abre tus turnos en segundos, recibe notificaciones y consúltalos sin conexión. No necesitas tienda de aplicaciones.
          </p>
        </div>

        <div className="pestanas" role="tablist" aria-label="Sistema del teléfono">
          <button role="tab" aria-selected={sistema === 'iphone'} className={sistema === 'iphone' ? 'activo' : ''} onClick={() => setSistema('iphone')}>iPhone</button>
          <button role="tab" aria-selected={sistema === 'android'} className={sistema === 'android' ? 'activo' : ''} onClick={() => setSistema('android')}>Android</button>
        </div>

        <ol className="tarjeta" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {pasos[sistema].map((paso, i) => (
            <li key={i} className="fila-item" style={{ borderTop: i > 0 ? '1px solid #E6EBEB' : 'none' }}>
              <span className="numero">{i + 1}</span>
              <div className="columna" style={{ gap: 3 }}>
                <span style={{ fontSize: 15, fontWeight: 700 }}>{paso.titulo}</span>
                <span className="texto-chico">{paso.texto}</span>
              </div>
            </li>
          ))}
        </ol>

        {sistema === 'iphone' && (
          <div className="aviso" style={{ background: '#FFF1D6', color: '#5C3300' }}>
            <Info size={20} style={{ flexShrink: 0 }} />
            <span>En iPhone las notificaciones solo funcionan si abres GesTurno desde el ícono de la pantalla de inicio.</span>
          </div>
        )}
      </main>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default InstalarApp
