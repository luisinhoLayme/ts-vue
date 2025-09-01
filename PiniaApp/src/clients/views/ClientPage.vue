<script setup lang='ts'>
import { watch } from 'vue'
import LoadingModal from '@/shared/components/LoadingModal.vue'
import { useRoute, useRouter } from 'vue-router';
import { useClient } from '../composables/useClient'

const route = useRoute()
const router = useRouter()

const {
  client,
  isLoading,
  isError,
  clientMutation,
  updateClient,
  isUpdating,
  isUpdatingSuccess
} = useClient( +route.params.id )

watch(clientMutation.isSuccess, () => {
  setTimeout(() => {
    clientMutation.reset()
  }, 2000)
})
watch( isError, () => {
  if (isError.value) router.replace('/clients')
})

</script>

<template>
  <section>
    <h3 v-if="isUpdating">Guardando...</h3>
    <h3 v-if="isUpdatingSuccess">Guardado</h3>

    <LoadingModal v-if="isLoading" />

    <section v-if="client">
      <h1>{{ client.name }}</h1>
      <form action="" @submit.prevent="updateClient(client)">
        <input
          type="text"
          placeholder="Nombre"
          v-model="client.name"
        >
        <br>
        <input
          type="text"
          placeholder="Direccion"
          v-model="client.address"
        >
        <br>
        <button :disabled="isUpdating" type="submit">Guardar</button>
      </form>
    </section>
    <h4>Client JSON:</h4>
    <code>
      {{ client }}
    </code>
  </section>
</template>

<style scoped>
input {
  width: 100%;
  padding: 10px 10px;
  margin-bottom: 5px;
  background-color: transparent;
  border-radius: .5em;
  border: 1px solid #333;
  outline: none;
  color: var(--text-color);
  &:focus {
    /* border: transparent; */
    box-shadow: 0 0 4px #333;
  }
}

button {
  background-color: var(--color-background-mute);
  padding: 10px 15px;
  border: 1px solid #333;
  border-radius: .4em;
  transition: background-color .3s ease-in-out;
  color: hsla(160, 100%, 37%, 1);
  cursor: pointer;

  @media (hover: hover) {
    &:hover {
      background-color: hsla(160, 100%, 37%, 0.2);
    }
  }
  &:disabled {
    background-color: #333;
    color: #202020;
    cursor: unset;
  }
}

h4 {
  margin-top: 1em;
  font-weight: 900;
}
code {
  width: 100%;
  display: block;
  padding: .4em;
  border-radius: .5em;
  box-shadow: 0 0 5px #333;
  background-color: var(--color-background-soft);
}

</style>
