<template>
  <section id="experience" class="py-20 lg:py-28">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <div class="mb-14 reveal-on-scroll">
        <div class="font-mono text-green-accent text-xs tracking-widest mb-3">// git log --career</div>
        <h2 class="section-heading text-4xl sm:text-5xl">Experience</h2>
      </div>

      <!-- Mobile: stacked -->
      <div class="block md:hidden space-y-5 reveal-on-scroll">
        <div v-for="job in experience" :key="job.company + job.period"
             class="timeline-content rounded-xl relative pl-6 border-l-2 border-panel-border">
          <div class="font-mono text-green-accent text-xs mb-3">{{ job.period }}</div>
          <h3 class="font-grotesk text-white font-semibold text-base mb-1">{{ job.title }}</h3>
          <div class="font-mono text-indigo-accent text-xs mb-4">{{ job.company }}</div>
          <p class="text-white/40 text-sm leading-relaxed mb-3 break-words">{{ job.description }}</p>
          <div v-if="job.details" class="detail-block">
            <p class="font-mono text-xs text-white/40 break-words"><span class="text-indigo-accent">key: </span>{{ job.details }}</p>
          </div>
          <div v-if="job.responsibilities" class="detail-block cyan">
            <p class="font-mono text-xs text-white/40 break-words"><span class="text-cyan-accent">resp: </span>{{ job.responsibilities }}</p>
          </div>
          <div v-if="job.achievements" class="detail-block green">
            <p class="font-mono text-xs text-white/40 break-words"><span class="text-green-accent">win: </span>{{ job.achievements }}</p>
          </div>
          <div v-if="job.projects" class="detail-block">
            <p class="font-mono text-xs text-white/40 break-words"><span class="text-indigo-accent">projects: </span>{{ job.projects }}</p>
          </div>
          <div class="detail-block cyan mt-3">
            <p class="font-mono text-xs text-white/40 break-words"><span class="text-cyan-accent">tech: </span>{{ job.technologies }}</p>
          </div>
        </div>
      </div>

      <!-- Desktop: alternating timeline -->
      <div class="hidden md:block reveal-on-scroll">
        <div class="timeline relative">
          <div class="timeline-item relative mb-12 w-1/2 odd:left-0 odd:pr-10 even:left-1/2 even:pl-10"
               v-for="job in experience" :key="job.company + job.period">
            <div class="timeline-content rounded-xl relative">
              <div class="font-mono text-green-accent text-xs mb-3">{{ job.period }}</div>
              <h3 class="font-grotesk text-white font-semibold text-lg mb-1">{{ job.title }}</h3>
              <div class="font-mono text-indigo-accent text-xs mb-4">{{ job.company }}</div>
              <p class="text-white/40 text-sm leading-relaxed mb-3 break-words">{{ job.description }}</p>
              <div v-if="job.details" class="detail-block">
                <p class="font-mono text-xs text-white/40 break-words"><span class="text-indigo-accent">key: </span>{{ job.details }}</p>
              </div>
              <div v-if="job.responsibilities" class="detail-block cyan">
                <p class="font-mono text-xs text-white/40 break-words"><span class="text-cyan-accent">resp: </span>{{ job.responsibilities }}</p>
              </div>
              <div v-if="job.achievements" class="detail-block green">
                <p class="font-mono text-xs text-white/40 break-words"><span class="text-green-accent">win: </span>{{ job.achievements }}</p>
              </div>
              <div v-if="job.projects" class="detail-block">
                <p class="font-mono text-xs text-white/40 break-words"><span class="text-indigo-accent">projects: </span>{{ job.projects }}</p>
              </div>
              <div class="detail-block cyan mt-3">
                <p class="font-mono text-xs text-white/40 break-words"><span class="text-cyan-accent">tech: </span>{{ job.technologies }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { ExperienceItem } from '../types/profile'

export default defineComponent({
  name: 'ExperienceSection',
  props: {
    experience: { type: Array as PropType<ExperienceItem[]>, required: true },
  },
})
</script>
