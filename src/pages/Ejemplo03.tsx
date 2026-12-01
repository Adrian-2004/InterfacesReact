const Admin = ()=> <p>Soy el panel del admin</p>
const Invitado = ()=> <p>Soy el panel del invitado</p>

export default function Ejemplo3(){
    const isAdmin = true
    return isAdmin === true? <Admin/> : <Invitado/>
}