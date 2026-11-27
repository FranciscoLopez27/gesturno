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
