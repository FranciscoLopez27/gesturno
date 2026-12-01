// Pantalla de inicio de sesión.
// No hay usuarios reales: se elige un rol de demostración y se entra.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Login() {
  const { setRol } = useApp()
  const navigate = useNavigate()
  const [rolElegido, setRolElegido] = useState('trabajador')

  function ingresar(e) {
    e.preventDefault()
    setRol(rolElegido)
    navigate(rolElegido === 'trabajador' ? '/inicio' : '/jefatura')
  }

  return (
    <div className="movil" style={{ padding: '72px 28px 28px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center' }}>
        <div style={{ width: 76, height: 76, borderRadius: 20, background: '#00705E', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(0,112,94,0.25)' }}>
          <span className="logo-gt" style={{ width: 38, height: 34, borderWidth: 3, borderRadius: 7, fontSize: 14, color: '#FFFFFF' }}>GT</span>
        </div>
        <h1 style={{ marginTop: 8, fontSize: 32, fontWeight: 500, color: '#00594B' }}>GesTurno</h1>
        <p style={{ fontSize: 15, color: '#4A5A5E' }}>Tus turnos y permisos en un solo lugar</p>
      </div>

      <form onSubmit={ingresar} style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 40 }}>
        <div className="campo">
          <label htmlFor="usuario">Usuario</label>
          <input id="usuario" type="text" placeholder="maria.gonzalez" autoComplete="username" />
        </div>
        <div className="campo">
          <label htmlFor="clave">Contraseña</label>
          <input id="clave" type="password" placeholder="••••••••" autoComplete="current-password" />
        </div>

        {/* Selector de rol solo para la demostración */}
        <div className="campo">
          <label>Entrar como (demostración)</label>
          <div className="pestanas">
            <button type="button" className={rolElegido === 'trabajador' ? 'activo' : ''} onClick={() => setRolElegido('trabajador')}>
              Trabajador
            </button>
            <button type="button" className={rolElegido === 'jefatura' ? 'activo' : ''} onClick={() => setRolElegido('jefatura')}>
              Jefatura
            </button>
          </div>
        </div>

        <button type="submit" className="boton" style={{ marginTop: 8, boxShadow: '0 6px 16px rgba(0,112,94,0.22)' }}>
          Ingresar
        </button>
        <a href="#" onClick={(e) => e.preventDefault()} style={{ alignSelf: 'center', fontSize: 15, fontWeight: 700, textDecoration: 'none', padding: 12 }}>
          ¿Olvidaste tu contraseña?
        </a>
      </form>

      <p style={{ marginTop: 'auto', textAlign: 'center', fontSize: 12, color: '#5B6770' }}>
        Tu cuenta es administrada por tu empresa
      </p>
    </div>
  )
}

export default Login
