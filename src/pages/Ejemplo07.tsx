interface Props{
    mensaje:string,
    modoDeFormatear: (texto:string) => string
}

function MiComponente({mensaje, modoDeFormatear}:Props){
    return <div>
       {modoDeFormatear(mensaje) }
    </div>
}
export default function Ejemplo07(){
const todoEnMayusculas = (texto:string) => texto.toUpperCase()
const todoEnMinusculas = (texto:string) => texto.toLowerCase()
// const todoEnMayusculas = ({texto}) => texto.charAt(0).toUpperCase
// const todoEnMayusculas = ({texto}) => {return ""}
    return <MiComponente mensaje= "Me gusta react" modoDeFormatear= {todoEnMayusculas}/>
    return <MiComponente mensaje= "Me gusta react" modoDeFormatear= {todoEnMinusculas}/>
}