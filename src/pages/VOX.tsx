import SantisaurioRex from '../assets/SantisaurioRex.jpg';

export default function VOX(){
      return <div>
    <header>
        <h1>VOX</h1>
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
        <img src={SantisaurioRex} alt="Santisaurio Rex" />
        <h2>Santiago Abascal</h2>
    </div>
    </div>

}