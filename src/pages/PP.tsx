import frijoles from "../assets/Frijolito.jpg";

export default function PP() {
  return (
    <div className="max-w-5xl mx-auto p-6 my-4 bg-white rounded-2xl shadow-md border-t-8 border-blue-600">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-extrabold text-blue-600!">
          Partido Popular
        </h1>
      </header>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <h2 className="text-xl font-bold text-blue-700! mb-3">
            Campaña Electoral
          </h2>
          <ul className="list-disc pl-5 space-y-2.5 text-slate-700 leading-relaxed">
            <li>
              Revisar y recortar la Ley Trans para eliminar la libre
              autodeterminación registral del sexo.
            </li>
            <li>
              Establecer el sexo biológico como único criterio obligatorio para
              las categorías deportivas femeninas.
            </li>
            <li>
              Eliminar el Ministerio de Igualdad y sustituir la ley educativa
              (LOMLOE) por una nueva norma.
            </li>
            <li>
              Derogar la Ley de Vivienda actual, eliminar las zonas tensionadas y
              suprimir el índice de precios del alquiler.
            </li>
            <li>
              Derogar la Ley de Amnistía y sustituir la Ley de Memoria Democrática
              por una nueva Ley de Concordia.
            </li>
            <li>
              Rebajar el IRPF a jóvenes (18 a 25 años) y aplicar deducciones
              fiscales para la compra y alquiler de vivienda.
            </li>
            <li>
              Endurecer el control de fronteras, fijar cupos anuales de visados y
              priorizar el retorno de menores migrantes no acompañados.
            </li>
          </ul>
        </div>

        <div className="w-full md:w-64 flex flex-col items-center bg-blue-50 p-4 rounded-xl border border-blue-200 shrink-0">
          <img
            src={frijoles}
            alt="Frijolito"
            className="w-48 h-auto object-cover rounded-xl shadow-sm mb-3"
          />
          <h2 className="text-lg font-bold text-blue-800! text-center">
            Alberto Nuñez Feijoo
          </h2>
        </div>
      </div>
    </div>
  );
}