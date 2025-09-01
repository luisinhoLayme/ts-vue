<script setup lang='ts'>
import { useRouter } from 'vue-router';
import type { Pokemon } from '../interfaces/pokemon';
import { useQueryClient } from '@tanstack/vue-query';
import { getPokemonById } from '../helpers/get-pokemon-by-id';

interface Props {
  pokemon: Pokemon
}

const { pokemon } = defineProps<Props>()

const router = useRouter()
const queryClient = useQueryClient()

const goTo = () => {
  router.push({
    name: 'pokemon-id',
    params: { id: pokemon.id },
  })
}

const prefetchPokemon = () => {
  // console.log(pokemon.id)
  queryClient.prefetchQuery({
    queryKey: ['pokemon', pokemon.id],
    queryFn: () => getPokemonById(pokemon.id)
  })
}

</script>

<template>
  <article @click="goTo" @mouseenter="prefetchPokemon">
    <img :src="pokemon.frontSprite" :alt="pokemon.name">
    <p>{{ pokemon.name }}</p>
  </article>
</template>

<style scoped>
article {
  display: grid;
  place-content: center;
  border: 1px solid #373434;
  border-style: dashed;
  padding: 1rem;
  border-radius: .5rem;
  transition: background-color .2s ease-in;

  &:hover {
    background-color: #1D1F1F;
  }
}
</style>
