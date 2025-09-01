<script setup lang='ts'>
import store from '@/store/store'
import PokemonCardList from '../components/PokemonCardList.vue';
import { useQuery } from '@tanstack/vue-query';
import { getPokemons } from '../helpers/get-pokemons';

useQuery({
  queryKey: ['pokemons'],
  queryFn: getPokemons,
  select: (data) => {
    store.loadedPokemons(data)
  }
})

console.log(store.pokemons.isLoading)

</script>

<template>
  <h1 v-if="store.pokemons.isLoading">Loading</h1>

  <div v-else-if="store.pokemons.hasError">
    {{ store.pokemons.errorMessage }}
  </div>

  <section v-else>
    <h1>Pokemon List Native: {{ store.pokemons.count }}</h1>

    <PokemonCardList
      :pokemons="store.pokemons.list ?? []"
    />

  </section>
</template>

<style scoped></style>
