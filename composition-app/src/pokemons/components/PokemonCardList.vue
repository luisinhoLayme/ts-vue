<script setup lang='ts'>
import PokemonCard from './PokemonCard.vue'
import type { Pokemon } from '../interfaces/pokemon'

interface Props {
  pokemons: Pokemon[]
}

defineProps<Props>()

</script>

<template>
  <section class="card-list">
    <span v-for="pokemon of $props.pokemons" :key="pokemon.id">
      <PokemonCard :pokemon="pokemon" />
    </span>
  </section>
</template>

<style scoped>
.card-list {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: .5rem;
}
</style>
