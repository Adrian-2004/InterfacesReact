import { Link, Route, Routes } from 'react-router'
import './App.css'
import Alumno from './components/Alumno'
import Productos from './pages/Productos'
import Contacto from './pages/Contacto'
import PSOE from './pages/PSOE'
import PP from './pages/PP'
import VOX from './pages/VOX'
import FrenteAmplio from './pages/FrenteAmplio'


function App() {
 
  return (
    <>
    
      <nav className='flex gap-4'>
        <Link to="/pro">Productos</Link>
        <Link to="/con">Contactos</Link>
        <Link to="/PSOE">PSOE</Link>
        <Link to="/PP">PP</Link>
        <Link to="/VOX">VOX</Link>
        <Link to="/FrenteAmplio">FrenteAmplio</Link>
      </nav>
 
    <main>
    <Routes>
      <Route path="/pro" element={<Productos/>} />
      <Route path="/con" element={<Contacto/>} />
      <Route path="/PSOE" element={<PSOE/>} />
      <Route path="/PP" element={<PP/>} />
      <Route path="/VOX" element={<VOX/>} />
      <Route path="/FrenteAmplio" element={<FrenteAmplio/>} />
    </Routes>
    </main>
    </>
  )
}

export default App
