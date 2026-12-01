function Error(){
    return <div>Hay Errores</div>
}

export default function Ejemplo04(){
    const hayErrores = true
    return <>
    {hayErrores && <Error/>}
    </>
}