import './assets/main.css'
import { VueQueryPlugin } from '@tanstack/vue-query'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './store/store'

const app = createApp(App)

// app.use(VueQueryPlugin)
VueQueryPlugin.install(app, {
  queryClientConfig: {
    defaultOptions: {
      queries: {
        gcTime: 1000 * 120, // 2 minutes
        refetchOnReconnect: 'always',
      },
    }
  },
  enableDevtoolsV6Plugin: true
})

app.use(router)

app.mount('#app')

