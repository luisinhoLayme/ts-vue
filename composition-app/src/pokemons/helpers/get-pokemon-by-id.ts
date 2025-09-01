import pokemonApi from "../api/pokemonApi"
import type { Pokemon } from "../interfaces/pokemon"
import type { PokemonResponse } from "../interfaces/pokemon.response"
import { sleep } from "./sleep"

export const getPokemonById = async (id: number): Promise<Pokemon> => {

  await sleep(2)
  // throw new Error('Error de prueba')

  const { data } = await pokemonApi.get<PokemonResponse>(`/pokemon/${ id }`)

  // console.log(data)

  return {
    id: data.id,
    name: data.name,
    frontSprite: data.sprites.front_default
  }
}
