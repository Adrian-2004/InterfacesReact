import { Link, Route, Routes } from 'react-router'
import './App.css'
import Alumno from './components/Alumno'
import Productos from './pages/Productos'
import Contacto from './pages/Contacto'

function App() {
 
  return (
    <>
    
      <nav className='flex gap-4'>
        <Link to="/pro">Productos</Link>
        <Link to="/con">Contactos</Link>
      </nav>
 
    <main>
      <h1 className='text-blue-700!'>Bienvenida</h1>
  <Alumno nombre = "Juan" edad = {20}></Alumno>
    </main>
    <Routes>
      <Route path="/pro" element={<Productos/>} />
      <Route path="/con" element={<Contacto/>} />
    </Routes>
    </>
  )
}

export default App
