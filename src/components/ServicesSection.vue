<template>
  <section id="services" class="py-20 lg:py-28 min-h-screen flex items-center">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

      <div class="mb-14 reveal-on-scroll">
        <div class="font-mono text-cyan-accent text-xs tracking-widest mb-3">// services.ts</div>
        <h2 class="section-heading text-4xl sm:text-5xl">My Services</h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 reveal-on-scroll">

        <div class="service-card group dark-panel p-7 rounded-xl flex flex-col gap-5 border-t-2 hover:border-t-indigo-accent"
             style="border-top-color:#6366f1">
          <div class="font-mono text-indigo-accent text-xs tracking-widest"># FS</div>
          <div>
            <h3 class="font-grotesk text-white font-semibold text-lg mb-3 group-hover:text-indigo-accent transition-colors duration-300">
              Full Stack Development
            </h3>
            <p class="text-white/40 text-sm leading-relaxed">
              Building complete web applications using PHP/Laravel, Vue.js/React, and Next.js with MySQL,
              RESTful APIs, and seamless frontend-backend integration.
            </p>
          </div>
          <div class="mt-auto font-mono text-indigo-accent/40 text-xs">php artisan make:app</div>
        </div>

        <div class="service-card group dark-panel p-7 rounded-xl flex flex-col gap-5 border-t-2"
             style="border-top-color:#22d3ee">
          <div class="font-mono text-cyan-accent text-xs tracking-widest"># EC</div>
          <div>
            <h3 class="font-grotesk text-white font-semibold text-lg mb-3 group-hover:text-cyan-accent transition-colors duration-300">
              E-commerce Solutions
            </h3>
            <p class="text-white/40 text-sm leading-relaxed">
              Developing comprehensive e-commerce platforms with automatic price updates, payment integration,
              inventory management, and multi-category product catalogs.
            </p>
          </div>
          <div class="mt-auto font-mono text-cyan-accent/40 text-xs">npm run checkout:init</div>
        </div>

        <div class="service-card group dark-panel p-7 rounded-xl flex flex-col gap-5 border-t-2"
             style="border-top-color:#10b981">
          <div class="font-mono text-green-accent text-xs tracking-widest"># SI</div>
          <div>
            <h3 class="font-grotesk text-white font-semibold text-lg mb-3 group-hover:text-green-accent transition-colors duration-300">
              System Integration
            </h3>
            <p class="text-white/40 text-sm leading-relaxed">
              Connecting services and platforms seamlessly - Google Workspace, Microsoft Exchange, payment
              gateways, and third-party APIs into unified business solutions.
            </p>
          </div>
          <div class="mt-auto font-mono text-green-accent/40 text-xs">docker-compose up --build</div>
        </div>

        <div class="service-card group dark-panel p-7 rounded-xl flex flex-col gap-5 border-t-2"
             style="border-top-color:#6366f1">
          <div class="font-mono text-indigo-accent text-xs tracking-widest"># APP</div>
          <div>
            <h3 class="font-grotesk text-white font-semibold text-lg mb-3 group-hover:text-indigo-accent transition-colors duration-300">
              Mobile Applications
            </h3>
            <p class="text-white/40 text-sm leading-relaxed">
              Cross-platform mobile apps for iOS and Android with live streaming, push notifications,
              real-time updates, and offline functionality.
            </p>
          </div>
          <div class="mt-auto font-mono text-indigo-accent/40 text-xs">ionic build --prod</div>
        </div>

      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ServicesSection',
})
</script>
