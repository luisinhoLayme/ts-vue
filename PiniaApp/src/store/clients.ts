import type { Client } from '@/clients/interfaces/client'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useClientsStore = defineStore('clients', () => {

  const currentPage = ref<number>(1)
  const totalPages = ref<number>(0)
  const clients = ref<Client[]>([])

  return {
    //state properties
    currentPage,
    totalPages,
    clients,

    //getters
    // squareCount: computed(() => count.value * count.value),

    //actions
    setClients(newClients: Client[]) {
      clients.value = newClients
    },
    setPage(page: number) {
      if (currentPage.value === page) return;
      if (page <= 0) return;

      currentPage.value = page
    },
    setPages(pages: number) {
      totalPages.value = pages
    }
  }
})
