// Formulario de nueva solicitud con validación de fechas y saldo
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleAlert, Info, Paperclip, WifiOff } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import { leerFecha, diasHabiles } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'

function NuevaSolicitud() {
  const { datos, crearSolicitud } = useApp()
  const online = useOnline()
  const navigate = useNavigate()
  const saldo = datos.trabajador.saldoVacaciones

  // Valores del formulario (parten con el ejemplo del mockup)
  const [tipo, setTipo] = useState('Vacaciones')
  const [desde, setDesde] = useState('14/12/2026')
  const [hasta, setHasta] = useState('18/12/2026')
  const [comentario, setComentario] = useState('')
  const [archivo, setArchivo] = useState('')

  // ---- Validación ----
  const inicio = leerFecha(desde)
  const fin = leerFecha(hasta)
  let error = null
  let dias = 0
  if (!inicio || !fin) {
    error = { titulo: 'Fecha no válida', texto: 'Escribe las fechas con el formato dd/mm/aaaa.' }
  } else if (fin < inicio) {
    error = { titulo: 'Fechas al revés', texto: 'La fecha de término no puede ser anterior a la de inicio.' }
  } else {
    dias = diasHabiles(inicio, fin)
    if (tipo === 'Vacaciones' && dias > saldo) {
      error = { titulo: 'Saldo insuficiente', texto: `Pides ${dias} días hábiles y tu saldo disponible es de ${saldo} días. Ajusta la fecha de término.` }
    }
  }

  // Botón del mockup que pone fechas que superan el saldo, para mostrar el error
  const mostrandoEjemplo = hasta === '23/12/2026'
  function verEjemplo() {
    setTipo('Vacaciones')
    setDesde('14/12/2026')
    setHasta(mostrandoEjemplo ? '18/12/2026' : '23/12/2026')
  }

  function enviar(e) {
    e.preventDefault()
    if (error || !online) return
    const nueva = crearSolicitud({ tipo, desde, hasta, dias, comentario })
    navigate('/enviada', { state: { id: nueva.id } })
  }

  return (
    <div className="movil trabajador">
      <Encabezado titulo="Nueva solicitud" volver="/solicitudes" />
      <form className="contenido angosto" style={{ gap: 18 }} onSubmit={enviar}>
        {!online && (
          <div className="aviso aviso-oscuro">
            <WifiOff size={20} style={{ flexShrink: 0 }} />
            <span><strong>Sin conexión</strong>Para enviar solicitudes necesitas internet. Puedes seguir consultando tus turnos.</span>
          </div>
        )}

        <div className="campo">
          <label htmlFor="tipo">Tipo de solicitud</label>
          <select id="tipo" value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option>Vacaciones</option>
            <option>Día administrativo</option>
            <option>Permiso médico</option>
            <option>Cambio de turno</option>
          </select>
        </div>

        <div className="dos-columnas">
          <div className="campo">
            <label htmlFor="inicio">Fecha de inicio</label>
            <input id="inicio" inputMode="numeric" placeholder="dd/mm/aaaa" value={desde} onChange={(e) => setDesde(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="termino">Fecha de término</label>
            <input id="termino" inputMode="numeric" placeholder="dd/mm/aaaa" value={hasta} onChange={(e) => setHasta(e.target.value)}
              className={error ? 'con-error' : ''} aria-invalid={!!error} aria-describedby="mensaje-fechas" />
          </div>
        </div>

        {error ? (
          <div id="mensaje-fechas" role="alert" className="aviso aviso-rojo">
            <CircleAlert size={20} style={{ flexShrink: 0 }} />
            <span><strong>{error.titulo}</strong>{error.texto}</span>
          </div>
        ) : (
          <div id="mensaje-fechas" className="aviso aviso-verde">
            <Info size={20} style={{ flexShrink: 0 }} />
            <span><strong>{dias} {dias === 1 ? 'día hábil' : 'días hábiles'}</strong>Saldo disponible: {saldo} días</span>
          </div>
        )}

        <div className="campo">
          <label htmlFor="comentario">Comentario <span style={{ fontWeight: 400, color: '#5B6770' }}>(opcional)</span></label>
          <textarea id="comentario" rows="3" placeholder="Agrega información para tu jefatura..." value={comentario} onChange={(e) => setComentario(e.target.value)} />
        </div>

        {/* El archivo no se sube a ningún lado: solo se muestra su nombre */}
        <label className="adjuntar">
          <Paperclip size={22} color="#00705E" />
          <span className="columna" style={{ gap: 3 }}>
            <span style={{ fontSize: 14, fontWeight: 700, color: '#00594B' }}>{archivo || 'Adjuntar documento de respaldo'}</span>
            <span className="texto-gris">PDF, JPG o PNG · Máx. 5 MB</span>
          </span>
          <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setArchivo(e.target.files[0]?.name || '')} />
        </label>

        <button type="button" onClick={verEjemplo} className="enlace-boton" style={{ alignSelf: 'flex-start', fontWeight: 400, textDecoration: 'underline' }}>
          {mostrandoEjemplo ? 'Ocultar ejemplo de validación' : 'Ver ejemplo de validación'}
        </button>

        <button type="submit" className="boton" disabled={!!error || !online} style={{ marginTop: 4, height: 52 }}>
          Enviar solicitud
        </button>
      </form>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default NuevaSolicitud
