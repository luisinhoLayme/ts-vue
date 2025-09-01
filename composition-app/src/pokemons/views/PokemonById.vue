<script setup lang='ts'>
import { useRoute } from 'vue-router';
import { usePokemon } from '../composables/usePokemon'
import { useQueryClient } from '@tanstack/vue-query';

defineProps({})

const route = useRoute()
const queryClient = useQueryClient()

const { id } = route.params

const { isLoading, isError, pokemon, errorMessage } = usePokemon(+id)

const invalidateQueries = () => {
  queryClient.invalidateQueries({ queryKey: ['pokemon', +id] })
}

</script>

<template>
  <button @click="invalidateQueries">Invalidar queries</button>

  <h2 v-if="isLoading">Loading...</h2>
  <h2 v-else-if="isError">{{ errorMessage }}</h2>
  <h3 v-else-if="!pokemon">No se encontro un pokemon con ese id</h3>

  <section v-else>
    <h1>{{ pokemon.name }}</h1>
    <div class="character-container">
      <img :src="pokemon.frontSprite" :alt="pokemon.name">
    </div>
  </section>
</template>

<style scoped>

</style>
