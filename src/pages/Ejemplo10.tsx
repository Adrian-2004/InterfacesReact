const nombres = ["Daniel", "Antonio","Pepe", "Marta", "Angel"]
const asignaturas = [
    {id:2, nombre:"Gest emp", difficult:8},
    {id:4, nombre:"Interfaces", difficult:10},
    {id:5, nombre:"Psp", difficult:3},
    {id:6, nombre:"Acc Datos", difficult:7},
    {id:9, nombre:"Multim", difficult:5},
    {id:10, nombre:"Ingles", difficult:2},
    {id:11, nombre:"IPEII", difficult:1},
    {id:12, nombre:"Digitalizacion", difficult:7}

]
//mostrar la lista de asignaturas 
function Profesores(){
    return <>
    <h2>Lista de profes</h2>
    <ul>
        {nombres.map((nombre) => <li key={nombre}>{nombre}</li>)}
    </ul>
    
    <h2>Lista de asignaturas</h2>
    <ul>
        {asignaturas.map((asig) => 
        <li className={asig.difficult<5?"text-red-400":"text-green-400"}
        key={asig.id}>{asig.nombre}({asig.difficult})</li>)}
    </ul>
    

    </>
}



export default function Ejemplo10(){
    return <Profesores/>
}