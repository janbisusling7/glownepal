// Starting point of the app: creates Vue, then plugs in Pinia (data stores),
// the router (pages) and Element Plus (UI components + icons).
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import App from './App.vue'
import router from './router'
import './styles/main.css'

const app = createApp(App)

// Register every Element Plus icon so we can write <Search />, <ShoppingCart /> etc.
for (const [name, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(name, component)
}

app.use(createPinia()) // must come before the router, because the router checks login
app.use(router)
app.use(ElementPlus)
app.mount('#app')
