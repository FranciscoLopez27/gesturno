// Ícono de color para cada tipo de notificación
import { Check, CalendarDays, Moon, FileText, X } from 'lucide-react'

const tipos = {
  check: { Icono: Check, fondo: '#E3F4E6', color: '#1E6B2E' },
  cal: { Icono: CalendarDays, fondo: '#DDF0EC', color: '#00705E' },
  moon: { Icono: Moon, fondo: '#E6E8F7', color: '#3B4BA8' },
  doc: { Icono: FileText, fondo: '#FFEBDD', color: '#C2410C' },
  x: { Icono: X, fondo: '#FDE4E4', color: '#A61B1B' },
}

function IconoNotificacion({ icono, redondo }) {
  const { Icono, fondo, color } = tipos[icono] || tipos.doc
  return (
    <span className="icono-cuadro" aria-hidden="true"
      style={{ width: redondo ? 36 : 40, height: redondo ? 36 : 40, borderRadius: redondo ? 18 : 10, background: fondo, color }}>
      <Icono size={18} />
    </span>
  )
}

export default IconoNotificacion
