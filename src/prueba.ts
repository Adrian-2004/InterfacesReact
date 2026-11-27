// eslint-disable-next-line no-useless-assignment
let edad:number = 20
edad = 50
console.log(edad)

const nombre:string = 'Manolo'
console.log(nombre)

const numeros: number[]=[1,2,3,4,5]
console.log(numeros)

const nombres: string[] = ['Adrian','Manolo','Angel']
console.log(nombres)

const variantes:[string,boolean, number] = ['Manolo',true,20]
console.log(variantes)
//eslint-disable-next-line @typescript-eslint/no-explicit-any
const valor :any = "esto es una frase"

console.log(valor)

const valorDesconocido : unknown = 20
console.log(valorDesconocido)

function suma(a:number,b:number) :number{
    return a+b
}
suma(20,10)

function saludar():void{
    console.log("Hola")

}
saludar()

// function error(mensaje:string):never{
// throw new Error(mensaje)
// }
 // error("Esto es un error")

const nulo :null = null
const indefinido :undefined = undefined

console.log(nulo)
console.log(indefinido)

const altura = 180  //Inferencia de tipos, altura ya es de tipo number
console.log(altura)

function resta(a:number,b:number){
    return a-b
}
resta(20,10)


const clavePrimaria : number|string = "Ad1234"
console.log(clavePrimaria)

const estadoCivil : "casado"|"soltero"| "viudo" = "soltero"
console.log(estadoCivil)

function saludar2 (nombre:string, apodo?:string){
    if(apodo){
        return `Hola ${nombre} (${apodo})`

    }else{
        return `Hola${nombre}`
    }
}

saludar2("Dionisio","Diony")

function isEven(number:number){
    return number%2 ===0
}
isEven(6)

function combinar (a:number, b:number):number
function combinar (a:string, b:string):string

//eslint-disable-next-line @typescript-eslint/no-explicit-any
function combinar (a:any, b:any){
    if(typeof a==="number"){
        return a+b
    }
    if(typeof a === "string"){
        return a+b
    }
}
combinar (3,4)
combinar("a","b")

const Persona :{nombre:string, edad:number, genero?:"masculino"|"femenino"} = {
    nombre: "Juan",
    edad:20,
    genero:"masculino"
}

console.log(Persona)


interface Mascota{
    nombre:string,
    edad:number,
    especie: "Perro"| "Lobo"| "Perrolobo",
    raza?:string,
    saltar (centimetros:number):void
}

const mascota : Mascota={
    nombre: "Pipo",
    edad:7,
    especie: "Perrolobo",
    raza:"Checoeslovaco",
    saltar: (centimetros) => console.log("Salto muy alto "+centimetros)//function saltar{console.log("Salto muy alto")}
}

console.log(mascota)
mascota.saltar(100)

class Moto{
   public cilindrada :number
    private marca :string
    protected cantidadGasolina :number
    constructor(marca:string){
        this.cilindrada = 125
        this.cantidadGasolina=0
        this.marca = marca
    }
    public acelerar() :void{
        console.log("CACHAUUUNNN")
    }
}
const miMoto = new Moto("Honda")
console.log(miMoto)


interface Volador{
volar(): void
}

interface Fumador {
fumar():void
}

interface Morible{
    morir():void
}

abstract class Animal{
abstract morir():void
}

class Gaviota extends Animal implements Volador, Fumador, Morible{
volar(){
    console.log("vuelo muy alto")
}
fumar(){
    console.log("ME FUMO 7 PORROS A LA HORA")
}
morir(){
    console.log("Y SE MURIÓ Y A SU BARCO LE LLAMO LIBERTAD")
}
}

console.log(new Gaviota())

function matar(cosa:Animal){
    cosa.morir()
}

matar(new Gaviota())

interface Usuario{
    nombre:string,
    edad:number
}

interface Empleado{
    salario:number,
    puesto:string
}

type UsuarioEmpleado = Usuario&Empleado

const jose: UsuarioEmpleado = {
    nombre: "Jose",
    edad:20,
    salario:200,
    puesto:"Admin"
}

console.log(jose)

interface Personal{
    id:number,
    nombre:string,
    edad:number
}
const personaHospital : Partial<Personal> = {
    
    nombre: "Maria",
    edad:30
}


personaHospital.nombre = "Mary"
console.log(personaHospital)

const personaHospital2: Readonly<Personal> = {
    id: 44,
    nombre: "Jose",
    edad:30
}

//personaHospital2.nombre = "Pepe"
console.log(personaHospital2)

const personaHostpital3: Pick<Personal, "nombre"> = {
    nombre: "Antonio"
}

console.log(personaHostpital3)

const personaHospital4 : Omit<Personal, "edad"> ={
    id:5, 
    nombre: "Rosa"
}
console.log(personaHospital4)

// ? <---- Optional chaining

interface Producto{
    nombre:string,
    precio:number,
    direccion?: {
        ciudad:string
    }
}

const producto: Producto = {
    nombre: "Raton",
    precio:30,
    /*direccion: {
        ciudad: "Vigo"
    }*/

}
/*
if(producto.direccion){
    console.log(producto.direccion.ciudad)
}else{
    console.log("La dir no existe")
}
*/

console.log(producto.direccion?.ciudad)

// ?? <------------nullish coalescing

const apellidos = "Juan"
//esto comprueba si es null o undefined
console.log("Tu apellido es: "+(apellidos??"anonimo"))


//esto comprueba si es nullish(0, false, "", NaN, null, undefined)
console.log("Tu apellido es: "+(apellidos??"anonimo"))


const alumnoManuel : Alumno= {
    nombre: "Manuel",
    notas: [4,8,2],
    apellidos:"Ruiz",
    rol: "Admin"
}

//tipa correctamente el alumno. Tiene notas medias de las tres evaluaciones, Tiene datos de donde vive (ciudad, calle, estado) es opcional
//tiene rol(puede ser admin, user)
//muestra por pantalla la ciudad en la que vive ese alumno
//en caso de no tener ciudad establecida, muestra, "Deconocido"
//No tiene que haber errores de linter

interface Alumno {
    nombre:string, 
    apellidos:string, 
    notas: [
        primeraEvaluacion:number, 
        segundaEvaluacion:number, 
        terceraEvaluacion:number
    ],
    direccion?:{
        ciudad:string, 
        calle:string,
        estado:string
    }, 
    rol: "Admin"|"User"
}

console.log(alumnoManuel.direccion?.calle?? "Desconocido")

const[nota1, nota2, nota3] = alumnoManuel.notas
console.log(nota1,nota2, nota3)



