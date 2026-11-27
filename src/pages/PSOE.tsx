import perro from "../assets/PerroSanxe.jpg";

export default function PSOE() {
  return (
    <div className="max-w-5xl mx-auto p-6 my-4 bg-white rounded-2xl shadow-md border-t-8 border-red-600">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-red-600!">
          Partido Socialista Español
        </h1>
      </header>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-red-700! mb-3">
            Campaña Electoral
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-slate-700 leading-relaxed">
            <li>
              Destinar el 1 % del PIB anual a vivienda para crear un parque
              público de 100.000 pisos.
            </li>
            <li>
              Préstamos sin intereses de hasta 50.000 euros para comprar casa
              (programa TUCASA) y seguro público de impago para jóvenes.
            </li>
            <li>
              Congelar temporalmente los alquileres que superen el índice de
              referencia en zonas tensionadas.
            </li>
            <li>
              Mantener el Salario Mínimo por encima del 60 % del sueldo medio y
              reducir la jornada a 37,5 horas sin recorte salarial.
            </li>
            <li>
              Defender la Ley Trans y los derechos LGTBIQ+, endureciendo en el
              Código Penal el castigo contra las terapias de conversión.
            </li>
            <li>
              Blindar en la Constitución la subida de las pensiones conforme al
              IPC y reforzar la sanidad pública al 7 % del PIB.
            </li>
            <li>
              Mantener la LOMLOE y las políticas de igualdad frente a los recortes
              y derogaciones de la derecha.
            </li>
          </ul>
        </div>

        <div className="w-full md:w-64 flex flex-col items-center bg-red-50 p-4 rounded-xl border border-red-200 shrink-0">
          <img
            src={perro}
            alt="Perro Sanxe"
            className="w-48 h-auto object-cover rounded-xl shadow-sm mb-3"
          />
          <h2 className="text-lg font-bold text-red-800! text-center">
            Pedro Sánchez
          </h2>
        </div>
      </div>
    </div>
  );
}