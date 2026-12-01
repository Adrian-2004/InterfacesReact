import { Component } from "react"
interface Props{
    nombre:string
}
class Saluda extends Component<Props>{
    render(){
        return <div>Hola!! {this.props.nombre}</div>
    }
}

export default function ejemplo01(){

    return <Saluda nombre= "Manolo"/>
}