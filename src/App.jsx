// Aquí van todas las rutas de la app (se completan en los siguientes commits)
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Routes>
      <Route path="*" element={<p style={{ padding: 24 }}>GesTurno en construcción</p>} />
    </Routes>
  )
}

export default App
