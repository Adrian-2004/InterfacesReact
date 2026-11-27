import SantisaurioRex from "../assets/SantisaurioRex.jpg";

export default function VOX() {
  return (
    <div className="max-w-5xl mx-auto p-6 my-4 bg-white rounded-2xl shadow-md border-t-8 border-green-600">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-green-600!">VOX</h1>
      </header>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-green-700! mb-3">
            Campaña Electoral
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-slate-700 leading-relaxed">
            <li>
              Derogar las llamadas «leyes de género» y la Ley contra la Violencia
              de Género, eliminando subvenciones a ONG y colectivos.
            </li>
            <li>
              Suprimir las líneas públicas de apoyo y diversidad LGTBIQ+ en
              educación, cultura y servicios sociales.
            </li>
            <li>
              Derogar la Ley de Vivienda, liberalizar suelo y aplicar IVA del 0 %
              en la compra de primera vivienda nueva.
            </li>
            <li>
              Imponer la prioridad nacional («los españoles primero») en vivienda
              pública, becas, guarderías e Ingreso Mínimo Vital.
            </li>
            <li>
              Cuota cero para autónomos que ingresen por debajo del salario mínimo
              y rebaja del IRPF según el número de hijos.
            </li>
            <li>
              Aplicar planes de remigración, prohibir regularizaciones masivas y
              vetar de por vida la regularización a quien entre sin papeles.
            </li>
            <li>
              Recortar el gasto político, eliminar organismos de igualdad y
              suprimir subvenciones a sindicatos y patronales.
            </li>
          </ul>
        </div>

        <div className="w-full md:w-64 flex flex-col items-center bg-green-50 p-4 rounded-xl border border-green-200 shrink-0">
          <img
            src={SantisaurioRex}
            alt="Santisaurio Rex"
            className="w-48 h-auto object-cover rounded-xl shadow-sm mb-3"
          />
          <h2 className="text-lg font-bold text-green-800! text-center">
            Santiago Abascal
          </h2>
        </div>
      </div>
    </div>
  );
}