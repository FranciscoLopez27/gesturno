// Funciones pequeñas que usan varias pantallas

// Texto de fechas para las listas: "07/12/2026 – 11/12/2026" o una sola fecha
export function textoFechas(s, corto = false) {
  const desde = corto ? s.desde.slice(0, 5) : s.desde
  const hasta = corto ? s.hasta.slice(0, 5) : s.hasta
  return s.desde === s.hasta ? desde : desde + ' – ' + hasta
}

// Cuenta cuántas personas hay en cada turno (M, T, N) para cada día de la semana
export function calcularCobertura(equipo, semana) {
  const cobertura = []
  for (let dia = 0; dia < 7; dia++) {
    const conteo = { M: 0, T: 0, N: 0 }
    equipo.forEach((persona) => {
      const turnos = persona.turnos[semana]
      if (turnos && conteo[turnos[dia]] !== undefined) conteo[turnos[dia]]++
    })
    cobertura.push(conteo)
  }
  return cobertura
}

// Convierte "14/12/2026" en una fecha de JavaScript. Devuelve null si está mal escrita.
export function leerFecha(texto) {
  const partes = texto.trim().split('/')
  if (partes.length !== 3) return null
  const [d, m, a] = partes.map(Number)
  const fecha = new Date(a, m - 1, d)
  if (fecha.getDate() !== d || fecha.getMonth() !== m - 1 || a < 2000) return null
  return fecha
}

// Cuenta los días hábiles (lunes a viernes) entre dos fechas, ambas incluidas
export function diasHabiles(inicio, fin) {
  let dias = 0
  const actual = new Date(inicio)
  while (actual <= fin) {
    const dow = actual.getDay()
    if (dow !== 0 && dow !== 6) dias++
    actual.setDate(actual.getDate() + 1)
  }
  return dias
}

// ---------- Funciones para los datos que llegan de la API ----------

const DIAS_CORTOS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb']

// "2026-12-14" -> "14/12/2026"
export function fechaCorta(iso) {
  const [a, m, d] = iso.split('-')
  return d + '/' + m + '/' + a
}

// "2026-12-14" -> fecha de JavaScript
export function fechaDesdeISO(iso) {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d)
}

// "2026-12-14" -> "lun 14/12/2026"
export function fechaLarga(iso) {
  return DIAS_CORTOS[fechaDesdeISO(iso).getDay()] + ' ' + fechaCorta(iso)
}

// "14/12/2026" -> "2026-12-14" (el formato que espera la API)
export function aISO(texto) {
  const fecha = leerFecha(texto)
  if (!fecha) return null
  const dosDigitos = (n) => String(n).padStart(2, '0')
  return fecha.getFullYear() + '-' + dosDigitos(fecha.getMonth() + 1) + '-' + dosDigitos(fecha.getDate())
}

// Fecha de JavaScript -> "14/12/2026"
export function textoDeFecha(fecha) {
  const dosDigitos = (n) => String(n).padStart(2, '0')
  return dosDigitos(fecha.getDate()) + '/' + dosDigitos(fecha.getMonth() + 1) + '/' + fecha.getFullYear()
}

// "María González" o "maria.gonzales" -> "MG"
export function iniciales(nombre) {
  return nombre.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('')
}

// "maria.gonzales" -> "Maria"
export function primerNombre(nombre) {
  const primero = nombre.split(/[\s._-]+/)[0] || ''
  return primero.charAt(0).toUpperCase() + primero.slice(1)
}

// "08:00:00" -> "08:00"
export function hora(texto) {
  return texto ? texto.slice(0, 5) : ''
}
