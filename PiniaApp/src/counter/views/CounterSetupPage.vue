<script setup lang='ts'>
import { storeToRefs } from 'pinia'
import CounterSetupValue from '../components/CounterSetupValue.vue'
import { useCounterSetupStore } from '../../store/counter-setup';
defineProps({})

const counterStore = useCounterSetupStore()
const { count, squareCount } = storeToRefs(counterStore)
const { increment, incrementBy, reset } = counterStore

</script>

<template>
  <h1>Pinia Options</h1>
  <h4>Counter 1 Page: {{ count }}</h4>
  <h4>Square Counter: {{ squareCount }}</h4>

  <br>
  <button @click="increment()">+1</button>
  <button @click="incrementBy(2)">+2</button>
  <button @click="incrementBy(5)">+5</button>
  <button @click="reset">Reset</button>

  <br>
  <CounterSetupValue />
</template>

<style scoped>
button {
  border-left: 2px;
}
</style>
