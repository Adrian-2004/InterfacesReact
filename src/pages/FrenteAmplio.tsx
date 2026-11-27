import AdaImg from "../assets/AdaColau.jpg";

export default function FrenteAmplio() {
  return (
    <div className="max-w-5xl mx-auto p-6 my-4 bg-white rounded-2xl shadow-md border-t-8 border-orange-500">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-orange-600!">
          Frente Amplio
        </h1>
      </header>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-orange-600! mb-3">
            Campaña Electoral
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-slate-700 leading-relaxed">
            <li>
              Topar el precio de los alquileres en zonas tensionadas para rebajar
              las rentas.
            </li>
            <li>
              Contratos de alquiler indefinidos por defecto y frenar los
              desahucios sin alternativa.
            </li>
            <li>
              Expropiar vivienda vacía a grandes fondos buitre e incorporar pisos
              de la SAREB al parque público.
            </li>
            <li>
              Impuesto del 10 % a propietarios con más de cuatro viviendas y tasa
              a grandes patrimonios.
            </li>
            <li>
              Blindar el Salario Mínimo por encima del 60 % del sueldo medio y
              revalorizar salarios con el IPC.
            </li>
            <li>
              Jornada laboral inmediata de 37,5 horas semanales y reducción
              progresiva hasta las 32 horas.
            </li>
            <li>
              Blindar y ampliar los derechos LGTBIQ+ y la Ley Trans frente a
              cualquier intento de recorte.
            </li>
            <li>
              Reforzar el acceso a la sanidad pública, la salud mental y el apoyo
              a la crianza sin discriminación.
            </li>
          </ul>
        </div>

        <div className="w-full md:w-64 flex flex-col items-center bg-orange-50 p-4 rounded-xl border border-orange-200 shrink-0">
          <img
            src={AdaImg}
            alt="AdaColau"
            className="w-48 h-auto object-cover rounded-xl shadow-sm mb-3"
          />
          <h2 className="text-lg font-bold text-orange-800! text-center">
            Ada Colau
          </h2>
        </div>
      </div>
    </div>
  );
}