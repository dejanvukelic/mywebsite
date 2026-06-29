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
  if (import.meta.env.DEV) {
    await purgeLegacyServiceWorker()
    createApp(App).mount('#app')
    return
  }

  const changed = await purgeLegacyServiceWorker()
  const alreadyPurged = sessionStorage.getItem(SW_PURGE_KEY) === '1'

  if (changed && !alreadyPurged) {
    sessionStorage.setItem(SW_PURGE_KEY, '1')
    window.location.reload()
    return
  }

  createApp(App).mount('#app')
}

bootstrap()
