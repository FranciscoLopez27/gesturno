// Etiqueta de color con el estado de una solicitud (Pendiente, Aprobada o Rechazada)
function Estado({ estado }) {
  return <span className={'estado estado-' + estado}>{estado}</span>
}

export default Estado
