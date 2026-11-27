import perro from '../assets/PerroSanxe.jpg';

export default function PSOE(){
     return <div>
    <header>
        <h1>Partido Socialista Español</h1>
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
        <img src={perro} alt="Perro Sanxe" />
        <h2>Pedro Sánchez</h2>
    </div>
    </div>
}