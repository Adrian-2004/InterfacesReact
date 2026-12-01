
//useEffect cuando quiero hacer algo cuando el componente se monta o se desmonta,
//  o cuando un estado cambie


import { useEffect, useState } from "react"

function MiComponente(){
    const [contador, setContador] = useState(1)
    useEffect(()=>{
console.log("Has cambiado el contador:", contador )
    }, [contador])


    function handleClick(){
        setContador(prev => prev+1)
    }
return <div>
    <button onClick={handleClick}>{contador}</button>
</div>
}


export default function Ejemplo11(){
    return<MiComponente/>
}