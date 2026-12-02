//  import type { ReactNode } from "react"

// interface Props{
//     children:ReactNode
// }
// function Mensaje({children}:Props) {
// return <p>{children}</p>
// }
// export default function Ejemplo09(){
//     return <Mensaje>
//         hola <strong>bro</strong>
//     </Mensaje>
// }
//Crea un componente de react que  convierta una temperatura de celsius a fahrenheit
//F = C*9/5+32
//Mostrara 30 grados por defecto cuando no se le pasen los grados
//Mostrara el rojo cuando se le pase un valor incorrecto <-273º

interface Props{
   celsius:number
  
}

function CalcularGrados({celsius}:Props){
    const fahrenheit = celsius*9/5+32
    return <div style ={{color: celsius <= -273?"red" : "green"}}>
        {celsius}Cºson {fahrenheit} Fº
    </div>
}

export default function Ejemplo09ejercicio(){
    return <>
    <CalcularGrados celsius = {30}/>
    <CalcularGrados celsius = {-300}/>
    </>
}


