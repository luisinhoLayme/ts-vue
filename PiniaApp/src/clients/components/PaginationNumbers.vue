<script setup lang='ts'>
import { toRef, ref, watch } from 'vue'

type Props = {
  totalPages: number,
  currentPage: number
}

type Emits = {
  (e: 'pageChange', value: number): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const currentPage = toRef(props, 'currentPage')
const totalPages = toRef(props, 'totalPages')

const totalPageNumbers = ref<number[]>([])
watch(totalPages, () => {
  totalPageNumbers.value = [...new Array(totalPages.value)].map((_, index) => index + 1)
}, { immediate: true })


</script>

<template>
  <section>
    <button
      :disabled="currentPage === 1"
      @click="emit('pageChange', currentPage - 1 )"
      :class="{ unhover: currentPage === 1 }"
    >Anterior</button>

    <button
      v-for="number of totalPageNumbers"
      :key="number"
      :class="{ active: currentPage === number }"
      @click="emit('pageChange', number)">{{ number }}</button>

    <button
      :disabled="currentPage === totalPages"
      :class="{ unhover: currentPage === totalPages }"
      @click="emit('pageChange', currentPage + 1 )"
    >Siguiente</button>
  </section>
</template>

<style scoped>
section {
  margin-top: 10px;
}

.unhover:hover {
  background-color: initial;
}

button {
  background-color: transparent;
  border-radius: 5px;
  border: 1px solid var(--color-border);
  color: var(--color-text);
  cursor: pointer;
  margin-right: 5px;
  padding: 10px;
  transition: all .5s;
  &:hover {
    background-color: hsla(160, 100%, 37%, 0.2);
  }
  &:disabled {
    cursor: not-allowed;
  }
  &.active {
    background-color: hsla(160, 100%, 37%, 0.2);
  }
}


</style>
