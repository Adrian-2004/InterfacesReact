import AdaImg from '../assets/AdaColau.jpg';

export default function FrenteAmplio(){
    return <div>
    <header>
        <h1>Frente Amplio</h1>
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
        <img src={AdaImg} alt="AdaColau" />
        <h2>Ada Colau</h2>
    </div>
    </div>

}