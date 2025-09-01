<script setup lang='ts'>
import { usePokemons } from '../composables/usePokemons'
import PokemonCardList from '../components/PokemonCardList.vue'

const { count, pokemons, isLoading, isError, error } = usePokemons()

</script>

<template>
  <h1 v-if="isLoading">Loading</h1>

  <div v-else-if="isError">
    {{ error }}
  </div>

  <section v-else>
    <h1>PokemonList: {{ count }}</h1>

    <div v-if="isLoading">Loading...</div>

    <PokemonCardList
      :pokemons="pokemons ?? []"
    />

  </section>
</template>

<style scoped></style>
