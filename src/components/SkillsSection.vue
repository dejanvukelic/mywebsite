<template>
  <section id="skills" class="py-20 lg:py-28 min-h-screen flex items-center">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

      <div class="mb-14 reveal-on-scroll">
        <div class="font-mono text-green-accent text-xs tracking-widest mb-3">// tree ./skills</div>
        <h2 class="section-heading text-4xl sm:text-5xl">My Skills</h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 reveal-on-scroll">

        <!-- Backend -->
        <div class="dark-panel p-6 rounded-xl">
          <div class="flex items-center gap-2 mb-5 pb-4 border-b border-panel-border">
            <span class="text-indigo-accent font-mono text-sm">📁</span>
            <span class="font-mono text-indigo-accent text-sm font-semibold">backend/</span>
          </div>
          <div class="font-mono text-sm space-y-2">
            <div v-for="(skill, i) in backendSkills" :key="skill.name" class="flex items-center gap-2 group">
              <span class="text-indigo-accent/50 select-none shrink-0">{{ i === backendSkills.length - 1 ? '└─' : '├─' }}</span>
              <span class="text-white/70 group-hover:text-white transition-colors duration-150">{{ skill.name }}</span>
            </div>
          </div>
        </div>

        <!-- Frontend -->
        <div class="dark-panel p-6 rounded-xl">
          <div class="flex items-center gap-2 mb-5 pb-4 border-b border-panel-border">
            <span class="text-cyan-accent font-mono text-sm">📁</span>
            <span class="font-mono text-cyan-accent text-sm font-semibold">frontend/</span>
          </div>
          <div class="font-mono text-sm space-y-2">
            <div v-for="(skill, i) in frontendSkills" :key="skill.name" class="flex items-center gap-2 group">
              <span class="text-cyan-accent/50 select-none shrink-0">{{ i === frontendSkills.length - 1 ? '└─' : '├─' }}</span>
              <span class="text-white/70 group-hover:text-white transition-colors duration-150">{{ skill.name }}</span>
            </div>
          </div>
        </div>

        <!-- Infrastructure -->
        <div class="dark-panel p-6 rounded-xl">
          <div class="flex items-center gap-2 mb-5 pb-4 border-b border-panel-border">
            <span class="text-green-accent font-mono text-sm">📁</span>
            <span class="font-mono text-green-accent text-sm font-semibold">infrastructure/</span>
          </div>
          <div class="font-mono text-sm space-y-2">
            <div v-for="(skill, i) in infrastructureSkills" :key="skill.name" class="flex items-center gap-2 group">
              <span class="text-green-accent/50 select-none shrink-0">{{ i === infrastructureSkills.length - 1 ? '└─' : '├─' }}</span>
              <span class="text-white/70 group-hover:text-white transition-colors duration-150">{{ skill.name }}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent, type PropType } from 'vue'
import type { Skill } from '../types/profile'

export default defineComponent({
  name: 'SkillsSection',
  props: {
    backendSkills: { type: Array as PropType<Skill[]>, required: true },
    frontendSkills: { type: Array as PropType<Skill[]>, required: true },
    infrastructureSkills: { type: Array as PropType<Skill[]>, required: true },
  },
})
</script>
