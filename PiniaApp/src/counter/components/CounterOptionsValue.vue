<script setup lang='ts'>
import { useCounterOptionsStore } from '../../store/counter-options';

defineProps({})

const counterStore = useCounterOptionsStore()
</script>

<template>
  <h1>El valor es: {{ counterStore.count }}</h1>
  <h4>Ultimo cambio: {{ counterStore.lastChange }}</h4>
</template>

<style scoped>

</style>
