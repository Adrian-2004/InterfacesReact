import { useEffect, useState } from "react";
import { pokeLoad, type Pokemon } from "../services/PokemonService";




export default function Ejemplo12(){
    const [pokemons, setPokemons] = useState <Pokemon[]>([])    
    const [error, setError] = useState<string|null>(null)
    const [loading, setLoading] = useState(true)
    
    useEffect( ()=>{//se ejecuta cuando el componente se monta
        const controller = new AbortController()
        let active = true
        async function load(){
            try{
                const datos = await pokeLoad(controller.signal)
                setPokemons(datos)
            }catch(error ){
                if(active) setError("error chungo mongolo "+error)
            }finally{
                if(active)setLoading(false)

            }
        }
load()

return() =>{//esto se ejecuta cuando se desmonte
    active = false 
controller.abort()
}
}, [])



if (loading) return <div>Cargando Pokémons....</div>
if(error) return  <div className="text-red-500">{error}</div>
if(pokemons.length === 0) return <div className="text-red-500">No hay pokémons</div>

    return(
    <ul>
        {pokemons.map( pokemon => <li key= {pokemon.name}>{pokemon.name}</li>) }
    </ul>

    )
}