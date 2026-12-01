// Hook que avisa si hay internet o no, usando navigator.onLine
import { useEffect, useState } from 'react'

// Guarda la fecha y hora en que la app tuvo conexión por última vez
function guardarHora() {
  const ahora = new Date()
  const dosDigitos = (n) => String(n).padStart(2, '0')
  const texto = dosDigitos(ahora.getDate()) + '/' + dosDigitos(ahora.getMonth() + 1) +
    ' a las ' + dosDigitos(ahora.getHours()) + ':' + dosDigitos(ahora.getMinutes())
  localStorage.setItem('turnosGuardados', texto)
}

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    if (navigator.onLine) guardarHora()
    const conectado = () => { setOnline(true); guardarHora() }
    const desconectado = () => setOnline(false)
    window.addEventListener('online', conectado)
    window.addEventListener('offline', desconectado)
    return () => {
      window.removeEventListener('online', conectado)
      window.removeEventListener('offline', desconectado)
    }
  }, [])

  return online
}

export default useOnline
