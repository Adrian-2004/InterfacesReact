interface Props{
    color:string, 
    size:number, 
    activo:boolean,
    dimensiones: number[]
    colorSecundario?:string
    forma:"cuadrado"|"rectangulo"|"circulo"
}


function MiComponente({color, size, activo, dimensiones, colorSecundario, forma= "cuadrado"}:Props){

    return (<div>
        Soy Un componente
        de color {color}
        de tamaño {size}
        {activo? "está activo": "no está activo"}
        dimensiones {dimensiones[0]}{dimensiones[1]}
        {colorSecundario && <p>de color secundario {colorSecundario}</p>}
        de la forma {forma}
        </div>
    )

}


export default function Ejemplo05(){

    return <MiComponente color= "Rojo"
     size = {33} 
     activo= {true} 
     dimensiones ={[34, 67]}
     forma = "cuadrado"/>

}