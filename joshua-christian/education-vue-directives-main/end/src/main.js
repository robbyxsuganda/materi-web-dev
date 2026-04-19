import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import NavBar from './components/NavBar.vue'

const app = createApp(App)

// global registration
app.component('NavBar', NavBar)

// global custom directive example shorthand
app.directive('color', (el, binding) => {
    // this will be called for both `mounted` and `updated`
    el.style.backgroundColor = binding.value
})

app.mount('#app')
