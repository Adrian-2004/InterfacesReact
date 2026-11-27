import frijoles from '../assets/Frijolito.jpg'; 
export default function PP (){
  return <div>
    <header>
        <h1>Partido Popular</h1>
    </header>
    {/* Div con la campaña electoral y lista desordenada */}
    <div>
        <h2>Campaña Electoral</h2>
        <ul>
            <li></li>
            <li></li>
            <li></li>
        </ul>
    </div>
    {/* Div con la imagen y nombre del candidato/a */}
    <div>
        <img src={frijoles} alt="Frijolito" />
        <h2>Alberto Nuñez Feijoo</h2>
    </div>
    </div>

}