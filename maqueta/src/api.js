// Conexión con la API de GesTurno (Django REST Framework en PythonAnywhere).
// Todas las pantallas piden y envían datos a través de estas funciones.

// Dirección de la API. Se puede cambiar con la variable VITE_API_URL
// (por ejemplo, para probar con el servidor local: http://127.0.0.1:8000/api)
const URL_API = import.meta.env.VITE_API_URL || 'https://gesturnoapp.pythonanywhere.com/api'

// El token se guarda en el teléfono para no pedir la contraseña cada vez
export function leerToken() {
  return localStorage.getItem('token')
}

// Convierte la respuesta de error de la API en un texto para mostrar
function mensajeDeError(datos) {
  if (datos.detalle) return datos.detalle
  if (datos.detail) return datos.detail
  const mensajes = Object.values(datos).flat().filter((m) => typeof m === 'string')
  return mensajes.length > 0 ? mensajes.join(' ') : 'Ocurrió un error en el servidor.'
}

// Hace una petición a la API y devuelve los datos en JSON.
// Si algo falla, lanza un error con un mensaje en español.
async function pedir(ruta, opciones = {}) {
  const token = leerToken()
  let respuesta
  try {
    respuesta = await fetch(URL_API + ruta, {
      ...opciones,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Token ' + token } : {}),
      },
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor. Revisa tu conexión a internet.')
  }

  if (respuesta.status === 204) return null // respuesta sin contenido (por ejemplo, al cancelar)
  const datos = await respuesta.json().catch(() => ({}))
  if (!respuesta.ok) {
    const error = new Error(mensajeDeError(datos))
    error.status = respuesta.status
    throw error
  }
  return datos
}

export const api = {
  login: (usuario, clave) =>
    pedir('/login/', { method: 'POST', body: JSON.stringify({ username: usuario, password: clave }) }),
  resumen: () => pedir('/resumen/'),
  turnos: () => pedir('/turnos/'),
  tipos: () => pedir('/tipos/'),
  solicitudes: () => pedir('/solicitudes/'),
  crearSolicitud: (datos) => pedir('/solicitudes/', { method: 'POST', body: JSON.stringify(datos) }),
  cancelarSolicitud: (id) => pedir('/solicitudes/' + id + '/', { method: 'DELETE' }),
  decidirSolicitud: (id, estado) =>
    pedir('/solicitudes/' + id + '/decidir/', { method: 'POST', body: JSON.stringify({ estado }) }),
}
