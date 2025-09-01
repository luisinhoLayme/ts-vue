<script setup lang="ts">
import ClientList from '../components/ClientList.vue'
import PaginationNumbers from '../components/PaginationNumbers.vue'
import LoadingModal from '@/shared/components/LoadingModal.vue'
import { useClients } from '../composables/useClients';


const { isLoading, clients, totalPageNumbers, totalPages, currentPage, getPage } = useClients()
</script>

<template>
  <section>
    <h1>Listado de clientes</h1>
    <!-- Client list  -->
    <ClientList :clients="clients" />
    <!-- Pagination numbers -->
    <PaginationNumbers
      :totalPages="totalPages"
      :currentPage="currentPage"
      @page-change="getPage"
    />
    <!-- Loding modal -->
    <LoadingModal v-if="isLoading" />
  </section>
</template>

<style scoped>

</style>
