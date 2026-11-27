import { Link, Route, Routes } from "react-router";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import PSOE from "./pages/PSOE";
import PP from "./pages/PP";
import VOX from "./pages/VOX";
import FrenteAmplio from "./pages/FrenteAmplio";

function App() {
  return (
    <>
      <nav className="bg-slate-900 text-white px-6 py-4 flex flex-wrap justify-center gap-6">
        <Link to="/PSOE" className="hover:underline font-semibold text-red-400">
          PSOE
        </Link>
        <Link to="/PP" className="hover:underline font-semibold text-blue-400">
          PP
        </Link>
        <Link to="/VOX" className="hover:underline font-semibold text-green-400">
          VOX
        </Link>
        <Link to="/FrenteAmplio" className="hover:underline font-semibold text-orange-400">
          FrenteAmplio
        </Link>
      </nav>

      <div className="p-6">
        <h1 className="text-3xl font-bold text-black">Campañas electorales</h1>
        <h2 className="text-xl font-semibold text-black mt-1">
          Elecciones 29N 2026
        </h2>
        <h3 className="p-3 text-base text-white mt-2">
          Pulsa arriba de todo en el partido que quieras visitar. Para saber su
          campaña personal.
        </h3>
      </div>

      <main className="px-6 pb-10">
        <Routes>
          <Route path="/pro" element={<Productos />} />
          <Route path="/con" element={<Contacto />} />
          <Route path="/PSOE" element={<PSOE />} />
          <Route path="/PP" element={<PP />} />
          <Route path="/VOX" element={<VOX />} />
          <Route path="/FrenteAmplio" element={<FrenteAmplio />} />
        </Routes>
      </main>
    </>
  );
}

export default App;