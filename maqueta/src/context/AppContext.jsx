// Estado global de la app.
// Las solicitudes, los turnos y el saldo vienen de la API de Django (datos reales).
// La planificación, la cobertura, los reemplazos y las notificaciones siguen siendo
// datos de ejemplo (datos.json), porque todavía no existen en el sistema.
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import datos from '../data/datos.json'
import { api } from '../api'
import { fechaCorta, fechaLarga, iniciales, primerNombre } from '../data/utilidades'

const AppContext = createContext()

// Lee un valor guardado en el teléfono (localStorage). Si no hay o está dañado, devuelve el valor por defecto.
function leerGuardado(clave, porDefecto) {
  try {
    const texto = localStorage.getItem(clave)
    return texto ? JSON.parse(texto) : porDefecto
  } catch {
    return porDefecto
  }
}

// Convierte una solicitud tal como llega de la API al formato que usan las pantallas
function adaptarSolicitud(s) {
  const dias = s.dias_habiles
  const creada = new Date(s.creado)
  const actualizada = new Date(s.actualizado)
  const formato = (f) => f.toLocaleDateString('es-CL') + ' · ' + f.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })
  const saldo = s.saldo_trabajador

  const historial = [{ titulo: 'Solicitud creada', detalle: s.trabajador_nombre, fecha: formato(creada) }]
  if (s.estado !== 'pendiente') {
    historial.push({ titulo: s.estado_texto, detalle: 'Jefatura', fecha: formato(actualizada) })
  }

  return {
    id: String(s.id), // las rutas usan el id como texto
    idApi: s.id,
    trabajadorId: iniciales(s.trabajador_nombre),
    nombre: s.trabajador_nombre,
    cargo: 'Trabajador',
    tipo: s.tipo_nombre,
    estado: s.estado_texto, // "Pendiente", "Aprobada" o "Rechazada"
    desde: fechaCorta(s.fecha_inicio),
    hasta: fechaCorta(s.fecha_termino),
    desdeLargo: fechaLarga(s.fecha_inicio),
    hastaLargo: fechaLarga(s.fecha_termino),
    duracion: dias === 1 ? '1 día hábil' : dias + ' días hábiles',
    saldo: s.tipo_descuenta ? saldo + ' días' : '—',
    saldoSiAprueba: s.tipo_descuenta ? Math.max(0, saldo - dias) + ' días' : '—',
    canal: 'GesTurno',
    enviada: creada.toLocaleDateString('es-CL'),
    comentario: s.motivo,
    alerta: '', // la cobertura todavía no se calcula en el servidor
    reemplazo: null,
    historial,
  }
}

export function AppProvider({ children }) {
  // Sesión: { usuario, nombre, rol }. Se guarda para no pedir la contraseña cada vez que se abre la app.
  const [usuario, setUsuario] = useState(() => leerGuardado('sesion', null))
  const [resumen, setResumen] = useState(null)
  const [solicitudes, setSolicitudes] = useState([])
  const [tipos, setTipos] = useState([])
  // Los turnos se guardan en el teléfono para poder verlos sin conexión
  const [turnos, setTurnos] = useState(() => leerGuardado('turnosGuardadosLista', []))
  const [notificaciones, setNotificaciones] = useState(datos.notificaciones)
  const [errorCarga, setErrorCarga] = useState('')
  const rol = usuario ? usuario.rol : null

  function cerrarSesion() {
    localStorage.removeItem('token')
    localStorage.removeItem('sesion')
    localStorage.removeItem('turnosGuardadosLista')
    setUsuario(null)
    setResumen(null)
    setSolicitudes([])
    setTurnos([])
  }

  // Pide a la API todos los datos que necesita el usuario conectado
  const cargarDatos = useCallback(async () => {
    try {
      const [lista, listaTipos] = await Promise.all([api.solicitudes(), api.tipos()])
      setSolicitudes(lista.map(adaptarSolicitud))
      setTipos(listaTipos)
      if (rol === 'trabajador') {
        const [datosResumen, listaTurnos] = await Promise.all([api.resumen(), api.turnos()])
        setResumen(datosResumen)
        setTurnos(listaTurnos)
        localStorage.setItem('turnosGuardadosLista', JSON.stringify(listaTurnos))
      }
      setErrorCarga('')
    } catch (error) {
      if (error.status === 401) {
        cerrarSesion() // el token ya no sirve: hay que volver a iniciar sesión
      } else {
        setErrorCarga(error.message) // sin conexión: se siguen mostrando los turnos guardados
      }
    }
  }, [rol])

  // Al abrir la app (o al iniciar sesión), se cargan los datos
  useEffect(() => {
    if (usuario) cargarDatos()
  }, [usuario, cargarDatos])

  async function iniciarSesion(nombreUsuario, clave) {
    localStorage.removeItem('token') // un token antiguo haría fallar el inicio de sesión
    const respuesta = await api.login(nombreUsuario, clave)
    localStorage.setItem('token', respuesta.token)
    const sesion = { usuario: respuesta.usuario, nombre: respuesta.nombre, rol: respuesta.rol }
    localStorage.setItem('sesion', JSON.stringify(sesion))
    setUsuario(sesion)
    return sesion
  }

  // Agrega una notificación nueva al principio de la lista (simulada, solo en este dispositivo)
  function agregarNotificacion(icono, titulo, texto) {
    const nueva = { id: Date.now(), icono, titulo, texto, hora: 'Ahora', leida: false }
    setNotificaciones((lista) => [nueva, ...lista])
  }

  // La jefatura aprueba o rechaza una solicitud (desde la web o desde el celular)
  async function decidirSolicitud(id, estado) {
    const solicitud = solicitudes.find((s) => s.id === id)
    try {
      const actualizada = await api.decidirSolicitud(solicitud.idApi, estado.toLowerCase())
      setSolicitudes((lista) => lista.map((s) => (s.id === id ? adaptarSolicitud(actualizada) : s)))
    } catch (error) {
      window.alert(error.message) // por ejemplo: el trabajador ya no tiene saldo suficiente
    }
  }

  // Reemplazos: solo en los datos de ejemplo (el servidor todavía no los maneja)
  function asignarReemplazo(id) {
    setSolicitudes((lista) => lista.map((s) => (s.id === id ? { ...s, reemplazoAsignado: true } : s)))
  }

  // El trabajador crea una solicitud. Si la API la rechaza, se lanza un error con el motivo.
  async function crearSolicitud({ tipoId, fechaInicio, fechaTermino, comentario }) {
    const creada = await api.crearSolicitud({
      tipo: tipoId,
      fecha_inicio: fechaInicio,
      fecha_termino: fechaTermino,
      motivo: comentario,
    })
    const nueva = adaptarSolicitud(creada)
    setSolicitudes((lista) => [nueva, ...lista])
    agregarNotificacion('doc', 'Solicitud recibida', 'Tu solicitud de ' + nueva.tipo.toLowerCase() + ' está en revisión.')
    cargarDatos() // actualiza el contador de pendientes del inicio
    return nueva
  }

  // El trabajador cancela una solicitud pendiente
  async function cancelarSolicitud(id) {
    const solicitud = solicitudes.find((s) => s.id === id)
    try {
      await api.cancelarSolicitud(solicitud.idApi)
      setSolicitudes((lista) => lista.filter((s) => s.id !== id))
      cargarDatos()
    } catch (error) {
      window.alert(error.message)
    }
  }

  // Marca todas como leídas, o todas como no leídas si ya estaban leídas
  function marcarTodas(leida) {
    setNotificaciones((lista) => lista.map((n) => ({ ...n, leida })))
  }

  function marcarLeida(id) {
    setNotificaciones((lista) => lista.map((n) => (n.id === id ? { ...n, leida: true } : n)))
  }

  // Los datos del usuario conectado reemplazan a los de ejemplo en las pantallas
  const nombre = usuario ? usuario.nombre : ''
  const datosApp = {
    ...datos,
    trabajador: {
      ...datos.trabajador,
      id: nombre ? iniciales(nombre) : datos.trabajador.id,
      nombre: nombre || datos.trabajador.nombre,
      primerNombre: nombre ? primerNombre(nombre) : datos.trabajador.primerNombre,
      saldoVacaciones: resumen ? resumen.saldo_vacaciones : 0,
    },
    jefatura: rol === 'jefatura'
      ? { ...datos.jefatura, nombre, iniciales: iniciales(nombre), cargo: 'Jefatura' }
      : datos.jefatura,
  }

  const valor = {
    datos: datosApp,
    usuario,
    rol,
    // setRol(null) se usa en los botones de "Cerrar sesión"
    setRol: (nuevo) => { if (nuevo === null) cerrarSesion() },
    iniciarSesion,
    cerrarSesion,
    cargarDatos,
    errorCarga,
    resumen,
    turnos,
    tipos,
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
