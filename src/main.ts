import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// Prevent stale service workers from serving old entry paths in local development.
if (import.meta.env.DEV && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    registrations.forEach(registration => {
      registration.unregister()
    })
  })
}

createApp(App).mount('#app')
