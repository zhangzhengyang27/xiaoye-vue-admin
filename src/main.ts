import { createApp } from 'vue'
import { createPinia } from 'pinia'
// import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import router from './router'
import 'normalize.css'
import 'remixicon/fonts/remixicon.css'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.use(createPinia())
app.use(router)
// app.use(Antd)
app.mount('#app')
