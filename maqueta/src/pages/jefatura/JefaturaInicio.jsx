// Decide qué versión mostrar a la jefatura según el ancho de la pantalla:
// computador (1024px o más) -> versión web, celular -> versión móvil
import { Navigate } from 'react-router-dom'

function JefaturaInicio() {
  const esEscritorio = window.innerWidth >= 1024
  return <Navigate to={esEscritorio ? '/jefatura/planificacion' : '/jefatura/bandeja'} replace />
}

export default JefaturaInicio
