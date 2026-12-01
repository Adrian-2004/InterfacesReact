import { useState } from "react"

function MiBoton(){
   // let contador = 0

const [contador, setContador] = useState(2)//contenedor de cosas

    function handleClick(){
        //contador++//mal
       //setContador(contador+1) esta bien pero lo de abajo es mejor y mas bonito

       setContador(prev=> prev+1)
        console.log("el contador vale ")

    }
    return <button onClick={handleClick} className="boder p-2 bg-amber-300 rounded-2xl text-black">Pulsame {contador}</button>
}

export default function Ejemplo08(){
    return <MiBoton/>
}