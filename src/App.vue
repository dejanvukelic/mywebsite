<template>
  <div class="overflow-x-hidden min-h-screen w-full font-grotesk relative">
    <!-- Particle network - fixed full-page behind all content -->
    <canvas id="particle-canvas"></canvas>

    <div class="relative z-10">
    <!-- Navigation -->
    <nav class="fixed top-0 w-full z-50 py-4 transition-all duration-300 backdrop-blur-md border-b border-white/5"
         :class="{ 'scrolled': isScrolled }"
         role="navigation" aria-label="Main navigation">
      <div class="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-8">

        <!-- Logo -->
        <div class="flex items-center gap-3" role="banner">
          <span class="font-mono text-indigo-accent text-base font-semibold select-none">&lt;/&gt;</span>
          <span class="font-mono text-white text-sm font-medium tracking-tight">dejan.page</span>
        </div>

        <!-- Desktop Navigation -->
        <ul class="hidden md:flex items-center gap-1">
          <li v-for="link in navLinks" :key="link.id">
            <a :href="'#' + link.id" @click="scrollTo(link.id)"
               class="font-mono text-sm text-white/50 hover:text-white px-3 py-2 rounded-lg transition-all duration-200 hover:bg-white/5 cursor-pointer block">
              {{ link.label }}
            </a>
          </li>
        </ul>

        <!-- Mobile Menu Button -->
        <button @click="isMobileMenuOpen = !isMobileMenuOpen"
                class="md:hidden p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
                aria-label="Toggle mobile menu">
          <svg class="w-5 h-5 transition-transform duration-300" :class="isMobileMenuOpen ? 'rotate-90' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Mobile Navigation Menu -->
      <div class="md:hidden transition-all duration-300 overflow-hidden"
           :class="isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'">
        <div class="px-4 py-3 space-y-1 border-t border-white/5 bg-[#04060f]/95">
          <a v-for="link in navLinks" :key="link.id"
             :href="'#' + link.id"
             @click="scrollTo(link.id); isMobileMenuOpen = false"
             class="block px-4 py-2.5 rounded-lg font-mono text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all duration-200 cursor-pointer">
            {{ link.label }}
          </a>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <header id="hero" class="min-h-screen flex items-center justify-center relative pt-24 pb-16" role="banner">
      <div class="max-w-7xl mx-auto px-4 sm:px-8 w-full">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-12 lg:gap-16">

          <!-- Left: name + tagline + CTA -->
          <div class="lg:max-w-2xl reveal-on-scroll">
            <div class="font-mono text-green-accent text-sm mb-5 tracking-widest">// fullstack engineer</div>
            <h1 class="font-grotesk font-bold leading-none mb-4" style="font-size: clamp(3rem, 9vw, 6.5rem);">
              <span class="text-white block">Dejan</span>
              <span class="text-indigo-accent block">Vukelić</span>
            </h1>

            <p class="text-white/50 text-lg max-w-xl mb-10 leading-relaxed">
              Passionate about building digital solutions that scale. I combine multiple technologies to create
              elegant, user-focused applications - from backend APIs to polished UIs.
            </p>

            <div class="flex flex-col sm:flex-row gap-4">
              <a href="#contact" @click="scrollTo('contact')"
                 class="px-7 py-3.5 bg-indigo-accent text-white font-grotesk font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 border border-indigo-accent hover:bg-indigo-500 text-center">
                Get In Touch
              </a>
              <a href="#portfolio" @click="scrollTo('portfolio')"
                 class="px-7 py-3.5 bg-transparent text-white font-grotesk font-semibold rounded-lg border border-white/20 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-accent hover:text-cyan-accent text-center">
                View Portfolio
              </a>
            </div>
          </div>

          <!-- Right: latest projects -->
          <div class="flex flex-row flex-wrap lg:flex-col gap-4 lg:min-w-[230px] reveal-on-scroll reveal-delay-2">
            <div class="stat-card flex-1 lg:flex-none flex items-center gap-3">
              <div>
                <div class="font-mono text-cyan-accent text-xs tracking-widest mb-1">// latest_projects</div>
                <a href="https://radiobox.live" target="_blank" class="block font-mono text-white text-sm font-medium hover:text-cyan-accent transition-colors duration-200">radiobox.live</a>
                <div class="font-mono text-white/35 text-xs mb-2">Online radio directory</div>

                <a href="https://overnight.rs" target="_blank" class="block font-mono text-white/80 text-sm font-medium hover:text-cyan-accent transition-colors duration-200">overnight.rs</a>
                <div class="font-mono text-white/35 text-xs mb-2">E-commerce platform</div>

                <a href="https://neodata.rs" target="_blank" class="block font-mono text-white/80 text-sm font-medium hover:text-cyan-accent transition-colors duration-200">neodata.rs</a>
                <div class="font-mono text-white/35 text-xs mb-2">Business website and services</div>

                <a href="https://play.google.com/store/apps/details?id=cc.vesti" target="_blank" class="block font-mono text-white/80 text-sm font-medium hover:text-cyan-accent transition-colors duration-200">vesti app</a>
                <div class="font-mono text-white/35 text-xs">News aggregation mobile app</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>

    <!-- Sections -->
    <AboutSection />
    <ServicesSection />
    <SkillsSection
      :backend-skills="backendSkills"
      :frontend-skills="frontendSkills"
      :infrastructure-skills="infrastructureSkills"
    />
    <PortfolioSection :portfolio="portfolio" />
    <ExperienceSection :experience="experience" />
    <ContactSection @submit-form="submitForm" :form="form" />

    <!-- Footer -->
    <footer class="border-t border-white/5 text-white text-center py-8" role="contentinfo">
      <div class="max-w-7xl mx-auto px-4 sm:px-8">
        <div class="font-mono text-white/30 text-xs mb-5 tracking-widest">
          &copy; {{ new Date().getFullYear() }} Dejan Vukelić - built with Vue + Tailwind
        </div>
        <nav class="flex flex-col sm:flex-row justify-center gap-3 items-center" aria-label="Social media links">
          <a href="https://linkedin.com/in/dejan-vukelic/" target="_blank"
             class="font-mono text-xs text-white/40 hover:text-cyan-accent px-4 py-2 border border-white/10 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-accent/40 flex items-center gap-2 w-full sm:w-auto justify-center">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
          <a href="/Dejan_Vukelic_Resume.pdf" target="_blank"
             class="font-mono text-xs text-white/40 hover:text-indigo-accent px-4 py-2 border border-white/10 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-accent/40 flex items-center gap-2 w-full sm:w-auto justify-center">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
            Resume
          </a>
          <a href="https://github.com/dejanvukelic" target="_blank"
             class="font-mono text-xs text-white/40 hover:text-green-accent px-4 py-2 border border-white/10 rounded-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-green-accent/40 flex items-center gap-2 w-full sm:w-auto justify-center">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
        </nav>
      </div>
    </footer>

    <!-- Scroll-to-top FAB -->
    <button class="fab-btn fixed bottom-6 right-6 w-11 h-11 rounded-full flex items-center justify-center z-50 cursor-pointer"
            @click="scrollToTop" v-show="isScrolled" aria-label="Scroll to top">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"/>
      </svg>
    </button>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import AboutSection from './components/AboutSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import PortfolioSection from './components/PortfolioSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ContactSection from './components/ContactSection.vue'
import navLinks from './data/navLinks'
import { backendSkills, frontendSkills, infrastructureSkills } from './data/skills'
import portfolio from './data/portfolio'
import experience from './data/experience'
import { initParticleCanvas } from './composables/useParticleCanvas'
import { initScrollReveal } from './composables/useScrollReveal'

export default defineComponent({
  name: 'App',
  components: {
    AboutSection,
    ServicesSection,
    SkillsSection,
    PortfolioSection,
    ExperienceSection,
    ContactSection
  },
  data() {
    return {
      isScrolled: false,
      isMobileMenuOpen: false,
      form: { name: '', email: '', message: '' },
      _cleanupParticles: null as null | (() => void),
      _cleanupReveal: null as null | (() => void),
      navLinks,
      backendSkills,
      frontendSkills,
      infrastructureSkills,
      portfolio,
      experience
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this._cleanupParticles = initParticleCanvas('particle-canvas')
    this.$nextTick(() => {
      this._cleanupReveal = initScrollReveal('.reveal-on-scroll')
    })
  },
  unmounted() {
    window.removeEventListener('scroll', this.handleScroll)
    if (typeof this._cleanupParticles === 'function') this._cleanupParticles()
    if (typeof this._cleanupReveal === 'function') this._cleanupReveal()
  },
  methods: {
    handleScroll() {
      const hero = document.getElementById('hero')
      this.isScrolled = hero
        ? window.scrollY > hero.offsetHeight - 100
        : window.scrollY > 100
    },
    scrollTo(id: string) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    },
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    submitForm() {
      alert('Thank you for your message! I will get back to you soon.')
      this.form = { name: '', email: '', message: '' }
    }
  },
})
</script>
