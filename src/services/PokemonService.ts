
export interface Pokemon{
    name:string
}
export async function pokeLoad(signal:AbortSignal) : Promise<Pokemon[]>{
   const response= await fetch("https://pokeapi.co/api/v2/pokemons", {signal})
   //Para que funcione cambia pokemons por pokemon en la APIKey
   if(!response.ok) throw new Error("Error al conectarse a la Api: "+response.status)
   const pokemon  = await response.json()
   return pokemon.results

}
