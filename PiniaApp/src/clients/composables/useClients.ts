import { useClientsStore } from "@/store/clients"
import clientsApi from "../../api/clients-api"
import type { Client } from "../interfaces/client"
import type { Pagination } from "../interfaces/response-pagination"
import { useQuery } from "@tanstack/vue-query"
import { storeToRefs } from "pinia"
import { computed, watch, watchEffect } from "vue"

const getClients = async (page: number):Promise<Pagination> => {
  await new Promise(resolve => {
    setTimeout(() => resolve(true), 1500)
  })

  const { data } = await clientsApi.get<Pagination>(`/clients?_page=${ page }`)
  return data
}

export const useClients = () => {
  const store = useClientsStore()
  const { currentPage, clients, totalPages } = storeToRefs(store)

  const { status, isLoading, data } = useQuery({
    queryKey: ['clients/page=', currentPage],
    queryFn: () => getClients(currentPage.value),
    // staleTime: 1000 * 60
  })

  // watchEffect(() => {
  //   if (status.value === 'success') {
  //     store.setClients(data.value!)
  //   }
  // })
  watch(data, clients => {
    if ( clients ) {
      store.setClients( clients.data )
      store.setPages(clients.pages)
    }
  })

  return {
    // propeties
    isLoading,
    clients,
    currentPage,
    totalPages,

    // methods
    getPage( page: number ) {
      store.setPage( page )
    },

    // getters
    // totalPageNumbers: computed(
    //   () => [...new Array(totalPages.value)].map((value, index) => index + 1)
    // ),
  }
}
