// Ícono según el tipo de solicitud
import { TreePalm, Briefcase, Stethoscope, Repeat } from 'lucide-react'

function IconoTipo({ tipo, size = 20 }) {
  if (tipo === 'Vacaciones') return <TreePalm size={size} />
  if (tipo === 'Día administrativo') return <Briefcase size={size} />
  if (tipo === 'Permiso médico') return <Stethoscope size={size} />
  return <Repeat size={size} />
}

export default IconoTipo
