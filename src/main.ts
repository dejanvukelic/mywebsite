import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

const SW_PURGE_KEY = 'sw-purge-done'

async function purgeLegacyServiceWorker(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) {
    return false
  }

  let changed = false

  if ('caches' in window) {
    const keys = await caches.keys()
    for (const key of keys) {
      await caches.delete(key)
      changed = true
    }
  }

  const registrations = await navigator.serviceWorker.getRegistrations()
  for (const registration of registrations) {
    await registration.unregister()
    changed = true
  }

  return changed
}

async function bootstrap() {
  createApp(App).mount('#app')

  const changed = await purgeLegacyServiceWorker()
  if (import.meta.env.DEV) {
    return
  }

  const alreadyPurged = sessionStorage.getItem(SW_PURGE_KEY) === '1'
  if (changed && !alreadyPurged) {
    sessionStorage.setItem(SW_PURGE_KEY, '1')
    window.location.reload()
  }
}

bootstrap()
