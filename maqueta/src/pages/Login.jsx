// Pantalla de inicio de sesión: usuario y contraseña reales, verificados por la API de Django.
// Según el rol que responde el servidor, se entra como trabajador o como jefatura.
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleAlert } from 'lucide-react'
import { useApp } from '../context/AppContext'

function Login() {
  const { iniciarSesion } = useApp()
  const navigate = useNavigate()
  const [usuario, setUsuario] = useState('')
  const [clave, setClave] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function ingresar(e) {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      const sesion = await iniciarSesion(usuario.trim(), clave)
      navigate(sesion.rol === 'jefatura' ? '/jefatura' : '/inicio')
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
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
        {error && (
          <div role="alert" className="aviso aviso-rojo">
            <CircleAlert size={20} style={{ flexShrink: 0 }} />
            <span>{error}</span>
          </div>
        )}
        <div className="campo">
          <label htmlFor="usuario">Usuario</label>
          <input id="usuario" type="text" placeholder="maria.gonzales" autoComplete="username" autoCapitalize="none"
            value={usuario} onChange={(e) => setUsuario(e.target.value)} required />
        </div>
        <div className="campo">
          <label htmlFor="clave">Contraseña</label>
          <input id="clave" type="password" placeholder="••••••••" autoComplete="current-password"
            value={clave} onChange={(e) => setClave(e.target.value)} required />
        </div>

        <button type="submit" className="boton" disabled={cargando} style={{ marginTop: 8, boxShadow: '0 6px 16px rgba(0,112,94,0.22)' }}>
          {cargando ? 'Ingresando…' : 'Ingresar'}
        </button>
      </form>

      <p style={{ marginTop: 'auto', textAlign: 'center', fontSize: 12, color: '#5B6770' }}>
        Tu cuenta es administrada por tu empresa
      </p>
    </div>
  )
}

export default Login
