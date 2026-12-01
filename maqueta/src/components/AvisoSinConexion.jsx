// Barra oscura que aparece cuando el celular no tiene internet
import { WifiOff } from 'lucide-react'

function AvisoSinConexion() {
  // Hora en que se guardaron los turnos por última vez (la guarda useOnline)
  const guardado = localStorage.getItem('turnosGuardados') || 'la última vez que te conectaste'
  return (
    <div className="sin-conexion" role="status">
      <WifiOff size={22} />
      <div>
        <strong style={{ fontSize: 14 }}>Sin conexión</strong>
        <span>Turnos guardados el {guardado}</span>
      </div>
    </div>
  )
}

export default AvisoSinConexion
