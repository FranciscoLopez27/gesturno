// Formulario de nueva solicitud.
// La app revisa las fechas y el saldo antes de enviar (para avisar rápido), y el servidor
// vuelve a aplicar todas las reglas de negocio al guardar.
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CircleAlert, Info, Paperclip, WifiOff } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useOnline from '../../hooks/useOnline'
import { diasHabiles, fechaDesdeISO } from '../../data/utilidades'
import Encabezado from '../../components/Encabezado'
import BarraNav from '../../components/BarraNav'

// Fecha de JavaScript -> "2026-12-14" (el formato del calendario y de la API)
function isoDe(fecha) {
  const dosDigitos = (n) => String(n).padStart(2, '0')
  return fecha.getFullYear() + '-' + dosDigitos(fecha.getMonth() + 1) + '-' + dosDigitos(fecha.getDate())
}
const hoy = isoDe(new Date())

// Mañana, como fecha sugerida para empezar
function manana() {
  const fecha = new Date()
  fecha.setDate(fecha.getDate() + 1)
  return isoDe(fecha)
}

function NuevaSolicitud() {
  const { datos, tipos, crearSolicitud } = useApp()
  const online = useOnline()
  const navigate = useNavigate()
  const saldo = datos.trabajador.saldoVacaciones

  const [tipoId, setTipoId] = useState('')
  const [desde, setDesde] = useState(manana())
  const [hasta, setHasta] = useState(manana())
  const [comentario, setComentario] = useState('')
  const [errorServidor, setErrorServidor] = useState('')
  const [enviando, setEnviando] = useState(false)

  // Cuando llegan los tipos desde la API, se elige el primero
  useEffect(() => {
    if (!tipoId && tipos.length > 0) setTipoId(String(tipos[0].id))
  }, [tipos, tipoId])

  const tipo = tipos.find((t) => String(t.id) === tipoId)

  // ---- Validación en la app (las mismas reglas las revisa el servidor) ----
  const inicio = desde ? fechaDesdeISO(desde) : null
  const fin = hasta ? fechaDesdeISO(hasta) : null
  let error = null
  let dias = 0
  if (!inicio || !fin) {
    error = { titulo: 'Faltan fechas', texto: 'Elige la fecha de inicio y la de término.' }
  } else if (fin < inicio) {
    error = { titulo: 'Fechas al revés', texto: 'La fecha de término no puede ser anterior a la de inicio.' }
  } else {
    dias = diasHabiles(inicio, fin)
    if (tipo && tipo.descuenta_saldo && dias > saldo) {
      error = { titulo: 'Saldo insuficiente', texto: `Pides ${dias} días hábiles y tu saldo disponible es de ${saldo} días. Ajusta la fecha de término.` }
    } else if (tipo && tipo.dias_maximos && dias > tipo.dias_maximos) {
      error = { titulo: 'Demasiados días', texto: `${tipo.nombre} permite como máximo ${tipo.dias_maximos} días hábiles por solicitud.` }
    }
  }
  // El documento de respaldo todavía se sube solo desde la web
  const requiereRespaldo = tipo && tipo.requiere_respaldo

  // Si la nueva fecha de inicio queda después del término, el término se mueve al mismo día
  function cambiarInicio(valor) {
    setDesde(valor)
    if (hasta && valor > hasta) setHasta(valor)
  }

  async function enviar(e) {
    e.preventDefault()
    if (error || !online || !tipo || requiereRespaldo) return
    setErrorServidor('')
    setEnviando(true)
    try {
      const nueva = await crearSolicitud({
        tipoId: tipo.id,
        fechaInicio: desde,
        fechaTermino: hasta,
        comentario,
      })
      navigate('/enviada', { state: { id: nueva.id } })
    } catch (err) {
      setErrorServidor(err.message) // por ejemplo: "La fecha de inicio no puede estar en el pasado."
    } finally {
      setEnviando(false)
    }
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
          <select id="tipo" value={tipoId} onChange={(e) => setTipoId(e.target.value)}>
            {tipos.map((t) => (
              <option key={t.id} value={t.id}>{t.nombre}</option>
            ))}
          </select>
        </div>

        <div className="dos-columnas">
          <div className="campo">
            <label htmlFor="inicio">Fecha de inicio</label>
            <input id="inicio" type="date" min={hoy} value={desde} onChange={(e) => cambiarInicio(e.target.value)} />
          </div>
          <div className="campo">
            <label htmlFor="termino">Fecha de término</label>
            <input id="termino" type="date" min={desde || hoy} value={hasta} onChange={(e) => setHasta(e.target.value)}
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
            <span>
              <strong>{dias} {dias === 1 ? 'día hábil' : 'días hábiles'}</strong>
              {tipo && tipo.descuenta_saldo ? 'Saldo disponible: ' + saldo + ' días' : 'Este tipo no descuenta del saldo de vacaciones'}
            </span>
          </div>
        )}

        <div className="campo">
          <label htmlFor="comentario">Comentario <span style={{ fontWeight: 400, color: '#5B6770' }}>(opcional)</span></label>
          <textarea id="comentario" rows="3" placeholder="Agrega información para tu jefatura..." value={comentario} onChange={(e) => setComentario(e.target.value)} />
        </div>

        {requiereRespaldo && (
          <div className="aviso aviso-amarillo">
            <Paperclip size={20} style={{ flexShrink: 0 }} />
            <span><strong>Requiere documento de respaldo</strong>Por ahora, este tipo de solicitud se envía desde el sitio web, donde se puede adjuntar el documento.</span>
          </div>
        )}

        {errorServidor && (
          <div role="alert" className="aviso aviso-rojo">
            <CircleAlert size={20} style={{ flexShrink: 0 }} />
            <span><strong>No se pudo enviar</strong>{errorServidor}</span>
          </div>
        )}

        <button type="submit" className="boton" disabled={!!error || !online || !tipo || requiereRespaldo || enviando} style={{ marginTop: 4, height: 52 }}>
          {enviando ? 'Enviando…' : 'Enviar solicitud'}
        </button>
      </form>
      <BarraNav soloEscritorio />
    </div>
  )
}

export default NuevaSolicitud
