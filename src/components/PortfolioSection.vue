<template>
  <section id="portfolio" class="py-20 lg:py-28">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <div class="mb-14 reveal-on-scroll">
        <div class="font-mono text-indigo-accent text-xs tracking-widest mb-3">// portfolio[]</div>
        <h2 class="section-heading text-4xl sm:text-5xl">Portfolio</h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 reveal-on-scroll">
        <div v-for="project in portfolio" :key="project.name" class="project-card group">
          <!-- Top accent line by type -->
          <div class="project-card-accent" :class="accentClass(project.type)"></div>

          <div class="p-5 flex flex-col h-full">
            <!-- Header -->
            <div class="flex items-start justify-between gap-3 mb-3">
              <h3 class="font-grotesk text-white font-semibold text-base leading-snug">{{ project.name }}</h3>
              <span class="font-mono text-xs px-2 py-0.5 rounded border shrink-0"
                    :class="badgeClass(project.type)">
                {{ project.type }}
              </span>
            </div>

            <!-- Description -->
            <p class="text-white/40 text-sm leading-relaxed mb-4 flex-1">{{ project.description }}</p>

            <!-- Tech stack -->
            <div class="bg-[#0d1124] border border-panel-border rounded-lg px-3 py-2 mb-4">
              <span class="font-mono text-white/30 text-xs">tech: </span>
              <span class="font-mono text-white/50 text-xs break-words">{{ project.tech }}</span>
            </div>

            <!-- Link -->
            <a :href="project.url.startsWith('http') ? project.url : 'https://' + project.url"
               class="inline-flex items-center gap-1.5 font-mono text-xs transition-all duration-200 group-hover:gap-2.5"
               :class="linkClass(project.type)"
               target="_blank">
              {{ project.urlText }}
              <svg class="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { PortfolioItem, PortfolioType } from '../types/profile'

export default defineComponent({
  name: 'PortfolioSection',
  props: {
    portfolio: { type: Array as PropType<PortfolioItem[]>, required: true },
  },
  methods: {
    accentClass(type: PortfolioType): string {
      const map: Record<PortfolioType, string> = {
        'E-commerce': 'accent-indigo',
        'Website':    'accent-cyan',
        'Mobile App': 'accent-green',
        'In App Game':'accent-indigo',
      }
      return map[type] || 'accent-indigo'
    },
    badgeClass(type: PortfolioType): string {
      const map: Record<PortfolioType, string> = {
        'E-commerce': 'text-indigo-accent border-indigo-accent/30 bg-indigo-accent/10',
        'Website':    'text-cyan-accent   border-cyan-accent/30   bg-cyan-accent/10',
        'Mobile App': 'text-green-accent  border-green-accent/30  bg-green-accent/10',
        'In App Game':'text-indigo-accent border-indigo-accent/30 bg-indigo-accent/10',
      }
      return map[type] || 'text-white/40 border-white/10'
    },
    linkClass(type: PortfolioType): string {
      const map: Record<PortfolioType, string> = {
        'E-commerce': 'text-indigo-accent/60 hover:text-indigo-accent',
        'Website':    'text-cyan-accent/60   hover:text-cyan-accent',
        'Mobile App': 'text-green-accent/60  hover:text-green-accent',
        'In App Game':'text-indigo-accent/60 hover:text-indigo-accent',
      }
      return map[type] || 'text-white/40 hover:text-white'
    },
  },
})
</script>
