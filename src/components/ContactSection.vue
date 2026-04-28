<template>
  <section id="contact" class="py-20 lg:py-28 min-h-screen flex items-center">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

      <div class="mb-14 reveal-on-scroll text-center">
        <div class="font-mono text-indigo-accent text-xs tracking-widest mb-3">// contact.send()</div>
        <h2 class="section-heading text-4xl sm:text-5xl">Contact Me</h2>
        <p class="text-white/40 text-base mt-4 max-w-xl mx-auto">
          Let's talk about how I can help you build something great.
        </p>
      </div>

      <div class="max-w-2xl mx-auto reveal-on-scroll">
        <div class="dark-panel p-8 sm:p-10 rounded-2xl border border-panel-border">
          <form action="https://formspree.io/f/mlevdapn" method="POST" class="space-y-6">

            <div>
              <label for="name" class="block font-mono text-xs text-white/40 tracking-widest mb-2">name</label>
              <input type="text" id="name" name="name" required
                     placeholder="Your name"
                     class="form-input" />
            </div>

            <div>
              <label for="email" class="block font-mono text-xs text-white/40 tracking-widest mb-2">email</label>
              <input type="email" id="email" name="_replyto" required
                     placeholder="your@email.com"
                     class="form-input" />
            </div>

            <div>
              <label for="message" class="block font-mono text-xs text-white/40 tracking-widest mb-2">message</label>
              <textarea id="message" name="message" required
                        placeholder="Tell me about your project..."
                        class="form-input resize-y"
                        style="min-height: 140px;"></textarea>
            </div>

            <button type="submit"
                    class="w-full px-8 py-3.5 bg-indigo-accent text-white font-grotesk font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-500 border border-indigo-accent text-base">
              Send Message
            </button>

          </form>

          <div class="mt-8 pt-6 border-t border-panel-border text-center">
            <p class="font-mono text-white/25 text-xs">// drop a message and I'll get back to you</p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'ContactSection',
})
</script>
