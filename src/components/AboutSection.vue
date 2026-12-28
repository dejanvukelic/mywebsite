<template>
  <section id="about" class="py-20 lg:py-28 min-h-screen flex items-center">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

      <div class="mb-14 reveal-on-scroll">
        <div class="font-mono text-indigo-accent text-xs tracking-widest mb-3">// about_me.json</div>
        <h2 class="section-heading text-4xl sm:text-5xl">About Me</h2>
      </div>

      <!-- Two-column: text left, terminal right -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 mb-16 items-start">

        <!-- Left: bio + trait cards -->
        <div class="reveal-on-scroll">
          <h3 class="font-grotesk text-2xl font-semibold text-white mb-5">Hello, I'm Dejan Vukelić</h3>
          <p class="text-white/50 text-base leading-relaxed mb-5">
            I'm a fullstack developer from Serbia. I work on web apps, APIs, and integrations, mainly
            with PHP/Laravel, Vue, and React.
          </p>
          <p class="text-white/50 text-base leading-relaxed mb-5">
            I also maintain and extend existing systems, including shop platforms and service
            integrations.
          </p>
          <p class="text-white/50 text-base leading-relaxed mb-8">
            In my free time I like to watch movies, listen to music and play with Raspberry Pi and Orange Pi
            computer boards creating small projects and services.
          </p>

          <div class="space-y-3">
            <div class="dark-panel p-4 flex items-start gap-3 rounded-xl">
              <span class="text-indigo-accent font-mono text-xs mt-0.5 shrink-0">[01]</span>
              <div>
                <div class="text-white font-semibold text-sm mb-1">Stack</div>
                <div class="text-white/40 text-sm">PHP, Laravel, Vue, and React</div>
              </div>
            </div>
            <div class="dark-panel p-4 flex items-start gap-3 rounded-xl">
              <span class="text-cyan-accent font-mono text-xs mt-0.5 shrink-0">[02]</span>
              <div>
                <div class="text-white font-semibold text-sm mb-1">Work</div>
                <div class="text-white/40 text-sm">E-commerce shops, hosting portals, and news and sports apps</div>
              </div>
            </div>
            <div class="dark-panel p-4 flex items-start gap-3 rounded-xl">
              <span class="text-green-accent font-mono text-xs mt-0.5 shrink-0">[03]</span>
              <div>
                <div class="text-white font-semibold text-sm mb-1">Side projects</div>
                <div class="text-white/40 text-sm">Small projects and services on Raspberry Pi and Orange Pi boards</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: terminal block -->
        <div class="reveal-on-scroll reveal-delay-2">
          <div class="terminal-window">
            <div class="terminal-titlebar">
              <span class="terminal-dot" style="background:#ff5f57"></span>
              <span class="terminal-dot" style="background:#febc2e"></span>
              <span class="terminal-dot" style="background:#28c840"></span>
              <span class="font-mono text-white/20 text-xs ml-3">dejan@fullstack ~ </span>
            </div>
            <div class="terminal-body text-xs sm:text-sm">
              <div><span class="term-prompt">❯ </span><span class="term-cmd">cat about.json</span></div>
              <div class="mt-2 term-comment">{</div>
              <div class="pl-4"><span class="term-key">"name"</span><span class="term-comment">: </span><span class="term-str">"Dejan Vukelić"</span><span class="term-comment">,</span></div>
              <div class="pl-4"><span class="term-key">"role"</span><span class="term-comment">: </span><span class="term-str">"Fullstack Developer"</span><span class="term-comment">,</span></div>
              <div class="pl-4"><span class="term-key">"stack"</span><span class="term-comment">: [</span></div>
              <div class="pl-8"><span class="term-str">"PHP"</span><span class="term-comment">, </span><span class="term-str">"Laravel"</span><span class="term-comment">, </span><span class="term-str">"Vue"</span><span class="term-comment">,</span></div>
              <div class="pl-8"><span class="term-str">"React"</span><span class="term-comment">, </span><span class="term-str">"Docker"</span><span class="term-comment">, </span><span class="term-str">"MySQL"</span></div>
              <div class="pl-4"><span class="term-comment">],</span></div>
              <div class="pl-4"><span class="term-key">"location"</span><span class="term-comment">: </span><span class="term-str">"Serbia"</span><span class="term-comment">,</span></div>
              <div class="term-comment">}</div>
              <div class="mt-3"><span class="term-prompt">❯ </span><span class="term-cmd">php artisan serve</span></div>
              <div class="mt-1 text-green-accent/80">INFO &nbsp;Server running on [http://127.0.0.1:8000]</div>
              <div class="mt-3"><span class="term-prompt">❯ </span><span class="term-cursor"></span></div>
            </div>
          </div>
        </div>

      </div>

      <!-- Current Focus -->
      <div class="reveal-on-scroll">
        <div class="font-mono text-white/30 text-xs tracking-widest mb-6">// current_focus</div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="dark-panel p-6 rounded-xl border-t-2" style="border-top-color:#6366f1">
            <h4 class="font-grotesk text-white font-semibold text-lg mb-3">Web Development</h4>
            <p class="text-white/40 text-sm leading-relaxed">
              I build Vue and Laravel apps, including the group.one hosting customer portal.
            </p>
          </div>
          <div class="dark-panel p-6 rounded-xl border-t-2" style="border-top-color:#22d3ee">
            <h4 class="font-grotesk text-white font-semibold text-lg mb-3">System Integration</h4>
            <p class="text-white/40 text-sm leading-relaxed">
              I connect Google Workspace, Microsoft Exchange, payment gateways, and hosting panels such as
              Plesk and cPanel.
            </p>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'AboutSection',
})
</script>
