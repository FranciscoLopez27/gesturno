// Estado global de la app.
// Aquí viven las solicitudes y notificaciones que comparten el trabajador y la jefatura.
// Todo está en memoria: si se recarga la página, vuelve a los datos de ejemplo.
import { createContext, useContext, useState } from 'react'
import datos from '../data/datos.json'

const AppContext = createContext()

export function AppProvider({ children }) {
  const [rol, setRol] = useState(null) // 'trabajador' o 'jefatura'
  const [solicitudes, setSolicitudes] = useState(datos.solicitudes)
  const [notificaciones, setNotificaciones] = useState(datos.notificaciones)

  // Agrega una notificación nueva al principio de la lista (para el trabajador)
  function agregarNotificacion(icono, titulo, texto) {
    const nueva = { id: Date.now(), icono, titulo, texto, hora: 'Ahora', leida: false }
    setNotificaciones((lista) => [nueva, ...lista])
  }

  // Cambia una solicitud usando una función que recibe la solicitud y devuelve la nueva
  function cambiarSolicitud(id, cambio) {
    setSolicitudes((lista) => lista.map((s) => (s.id === id ? cambio(s) : s)))
  }

  // La jefatura aprueba o rechaza una solicitud (desde la web o desde el celular)
  function decidirSolicitud(id, estado, desde) {
    const solicitud = solicitudes.find((s) => s.id === id)
    cambiarSolicitud(id, (s) => ({
      ...s,
      estado,
      historial: [
        ...s.historial,
        { titulo: estado, detalle: datos.jefatura.nombre + ' · desde ' + desde, fecha: 'Ahora' },
      ],
    }))
    // Si la solicitud es de María (la trabajadora de ejemplo), le llega una notificación
    if (solicitud.trabajadorId === datos.trabajador.id) {
      const fechas = solicitud.desde === solicitud.hasta
        ? 'del ' + solicitud.desde.slice(0, 5)
        : 'del ' + solicitud.desde.slice(0, 5) + ' al ' + solicitud.hasta.slice(0, 5)
      if (estado === 'Aprobada') {
        agregarNotificacion('check', 'Tu solicitud de ' + solicitud.tipo.toLowerCase() + ' fue aprobada', solicitud.tipo + ' ' + fechas + '.')
      } else {
        agregarNotificacion('x', 'Tu solicitud de ' + solicitud.tipo.toLowerCase() + ' fue rechazada', 'Revisa el detalle de tu solicitud ' + fechas + '.')
      }
    }
  }

  // La jefatura asigna a un reemplazo para cubrir el turno
  function asignarReemplazo(id) {
    cambiarSolicitud(id, (s) => ({
      ...s,
      reemplazoAsignado: true,
      historial: [
        ...s.historial,
        { titulo: 'Reemplazo asignado', detalle: s.reemplazo.nombre + ' cubre el turno ' + s.reemplazo.turno, fecha: 'Ahora' },
      ],
    }))
  }

  // El trabajador crea una solicitud nueva desde el formulario
  function crearSolicitud({ tipo, desde, hasta, dias, comentario }) {
    const nueva = {
      id: '2026-' + String(Date.now()).slice(-4), // número de ejemplo
      trabajadorId: datos.trabajador.id,
      nombre: datos.trabajador.nombre,
      cargo: datos.trabajador.cargo,
      tipo,
      estado: 'Pendiente',
      desde,
      hasta,
      desdeLargo: desde,
      hastaLargo: hasta,
      duracion: dias === 1 ? '1 día hábil' : dias + ' días hábiles',
      saldo: tipo === 'Vacaciones' ? datos.trabajador.saldoVacaciones + ' días' : '—',
      saldoSiAprueba: tipo === 'Vacaciones' ? datos.trabajador.saldoVacaciones - dias + ' días' : '—',
      canal: 'App móvil',
      enviada: 'Hoy',
      comentario,
      alerta: '',
      reemplazo: null,
      historial: [
        { titulo: 'Solicitud creada', detalle: datos.trabajador.nombre + ' · desde la app móvil', fecha: 'Ahora' },
        { titulo: 'Notificada a la jefatura', detalle: 'Sistema GesTurno', fecha: 'Ahora' },
      ],
    }
    setSolicitudes((lista) => [nueva, ...lista])
    agregarNotificacion('doc', 'Solicitud recibida', 'Tu solicitud de ' + tipo.toLowerCase() + ' está en revisión.')
    return nueva
  }

  // El trabajador cancela una solicitud pendiente (se quita de la lista)
  function cancelarSolicitud(id) {
    setSolicitudes((lista) => lista.filter((s) => s.id !== id))
  }

  // Marca todas como leídas, o todas como no leídas si ya estaban leídas
  function marcarTodas(leida) {
    setNotificaciones((lista) => lista.map((n) => ({ ...n, leida })))
  }

  function marcarLeida(id) {
    setNotificaciones((lista) => lista.map((n) => (n.id === id ? { ...n, leida: true } : n)))
  }

  const valor = {
    datos,
    rol,
    setRol,
    solicitudes,
    notificaciones,
    sinLeer: notificaciones.filter((n) => !n.leida).length,
    decidirSolicitud,
    asignarReemplazo,
    crearSolicitud,
    cancelarSolicitud,
    marcarTodas,
    marcarLeida,
  }

  return <AppContext.Provider value={valor}>{children}</AppContext.Provider>
}

// Atajo para usar el estado global en cualquier pantalla
export function useApp() {
  return useContext(AppContext)
}
