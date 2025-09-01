import { useQuery } from "@tanstack/vue-query";
import { getPokemonById } from '../helpers/get-pokemon-by-id'
import { computed } from "vue";

// useQuery
// ['pokemon', id]

export const usePokemon = ( id: number ) => {

  const { isLoading, data: pokemon, isError, error } = useQuery({
    queryKey: ['pokemon', id],
    queryFn: () => getPokemonById(id),
    // retry: 2,
  })

  return {
    isLoading,
    pokemon,
    isError,
    errorMessage: error
  }
}

