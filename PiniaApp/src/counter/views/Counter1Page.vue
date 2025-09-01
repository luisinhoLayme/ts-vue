<script setup lang='ts'>
import { useCounterOptionsStore } from '@/store/counter-options'
import { storeToRefs } from 'pinia'
import CounterOptionsValue from '../components/CounterOptionsValue.vue'
defineProps({})

const counterStore = useCounterOptionsStore()
const { count, squareCount } = storeToRefs(counterStore)
const { increment, incrementBy } = counterStore

</script>

<template>
  <h1>Pinia Options</h1>
  <h4>Counter 1 Page: {{ count }}</h4>
  <h4>Square Counter: {{ squareCount }}</h4>

  <br>
  <button @click="increment()">+1</button>
  <button @click="incrementBy(2)">+2</button>
  <button @click="incrementBy(5)">+5</button>
  <button @click="counterStore.$reset">Reset</button>

  <br>
  <CounterOptionsValue />
</template>

<style scoped>
button {
  border-left: 2px;
}
</style>
