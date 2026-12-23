import { createBootstrap } from 'bootstrap-vue-next'
import { createApp } from 'vue'

import App from '@/app.vue'
import router from '@/router'


// bootstrap js + bootstrap-icons
import "bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

// solstice bootstrap theme
import "solstice-theme/dist/solstice.min.css";

// solstice-vue comps
import "solstice-vue/dist/style.css";

// bootstrap-vue-next css
import "bootstrap-vue-next/dist/bootstrap-vue-next.css";


const app = createApp(App)

// bootstrap-vue-next
app.use(createBootstrap())

// vue-router
app.use(router)
app.mount('#app')
