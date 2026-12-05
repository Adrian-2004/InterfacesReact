import { Link, Route, Routes } from "react-router";
import Productos from "./pages/Productos";
import Contacto from "./pages/Contacto";
import PSOE from "./pages/PSOE";
import PP from "./pages/PP";
import VOX from "./pages/VOX";
import FrenteAmplio from "./pages/FrenteAmplio";
import Ejemplo01 from "./pages/Ejemplo01";
import Ejemplo02 from "./pages/Ejemplo02";
import Ejemplo03 from "./pages/Ejemplo03";
import Ejemplo04 from "./pages/Ejemplo04";
import Ejemplo05 from "./pages/Ejemplo05";
import Ejemplo06 from "./pages/Ejemplo06";
import Ejemplo07 from "./pages/Ejemplo07";
import Ejemplo08 from "./pages/Ejemplo08";
import Ejemplo09 from "./pages/Ejemplo09";
import Ejemplo10 from "./pages/Ejemplo10";
import Ejemplo11 from "./pages/Ejemplo11";
import Ejemplo12 from "./pages/Ejemplo12";
//import Ejemplo13 from "./pages/Ejemplo13";
import Ejemplo14 from "./pages/Ejemplo14";
import Ejemplo15 from "./pages/Ejemplo15";
import Ejemplo16 from "./pages/Ejemplo16";
import Ejemplo17 from "./pages/Ejemplo17";
import Ejemplo18 from "./pages/Ejemplo18";
import Ejemplo09ejercicio from "./pages/Ejemplo09ejercicio"
import Detector from "./pages/Detector"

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
        <Link
          to="/FrenteAmplio"
          className="hover:underline font-semibold text-orange-400"
        >
          FrenteAmplio
        </Link>

        <Link to="/ejemplo01" className="hover:underline font-semibold">
          Ejemplo 01
        </Link>
        <Link to="/ejemplo02" className="hover:underline font-semibold">
          Ejemplo 02
        </Link>
        <Link to="/ejemplo03" className="hover:underline font-semibold">
          Ejemplo 03
        </Link>
        <Link to="/ejemplo04" className="hover:underline font-semibold">
          Ejemplo 04
        </Link>
        <Link to="/ejemplo05" className="hover:underline font-semibold">
          Ejemplo 05
        </Link>
        <Link to="/ejemplo06" className="hover:underline font-semibold">
          Ejemplo 06
        </Link>
        <Link to="/ejemplo07" className="hover:underline font-semibold">
          Ejemplo 07
        </Link>
        <Link to="/ejemplo08" className="hover:underline font-semibold">
          Ejemplo 08
        </Link>
        <Link to="/ejemplo09" className="hover:underline font-semibold">
          Ejemplo 09
        </Link>
        <Link to="/ejemplo10" className="hover:underline font-semibold">
          Ejemplo 10
        </Link>
        <Link to="/ejemplo11" className="hover:underline font-semibold">
          Ejemplo 11
        </Link>
        <Link to="/ejemplo12" className="hover:underline font-semibold">
          Ejemplo 12
        </Link>
        <Link to="/Detector" className="hover:underline font-semibold">
          Detector
        </Link>
      </nav>

      <div className="p-6">
        <h1 className="text-3xl font-bold text-black">Campañas electorales</h1>
        <h2 className="text-xl font-semibold text-black mt-1">
          Elecciones 29N 2026
        </h2>
        <h3 className="p-3 text-base text-slate-700 mt-2">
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
          <Route path="/ejemplo01" element={<Ejemplo01 />} />
          <Route path="/ejemplo02" element={<Ejemplo02 />} />
          <Route path="/ejemplo03" element={<Ejemplo03 />} />
          <Route path="/ejemplo04" element={<Ejemplo04 />} />
          <Route path="/ejemplo05" element={<Ejemplo05 />} />
          <Route path="/ejemplo06" element={<Ejemplo06 />} />
          <Route path="/ejemplo07" element={<Ejemplo07 />} />
          <Route path="/ejemplo08" element={<Ejemplo08 />} />
          <Route path="/ejemplo09" element={<Ejemplo09 />} />
          <Route path="/ejemplo09Ejercicio" element={<Ejemplo09ejercicio />} />
          <Route path="/ejemplo10" element={<Ejemplo10 />} />
          <Route path="/ejemplo11" element={<Ejemplo11 />} />
          <Route path="/ejemplo12" element={<Ejemplo12 />} />
          {/* <Route path="/ejemplo13" element={<Ejemplo13 />} /> */}
          <Route path="/ejemplo14" element={<Ejemplo14 />} />
          <Route path="/ejemplo15" element={<Ejemplo15 />} />
          <Route path="/ejemplo16" element={<Ejemplo16 />} />
          <Route path="/ejemplo17" element={<Ejemplo17 />} />
          <Route path="/ejemplo18" element={<Ejemplo18 />} />
          <Route path="/detector" element={<Detector/>} />
        </Routes>
      </main>
    </>
  );
}

export default App;