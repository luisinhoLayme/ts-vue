<!-- <script lang="ts" src="./CounterView.ts"> -->
<script setup lang="ts">
import { ref } from 'vue';

const counter = ref(5)
const increase = () => {
  counter.value++
}

</script>

<template>
  <div>CounterView:  {{ counter }}</div>
  <button @click="counter++">+1</button>
</template>

<style scoped>

</style>
