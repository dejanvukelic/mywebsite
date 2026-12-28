/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{vue,js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                'grotesk': ['"Space Grotesk"', 'sans-serif'],
                'mono': ['"JetBrains Mono"', 'monospace'],
                'inter': ['Inter', 'sans-serif'],
            },
            colors: {
                'site-bg': '#04060f',
                'indigo-accent': '#6366f1',
                'indigo-btn': '#4f46e5',
                'cyan-accent': '#22d3ee',
                'green-accent': '#10b981',
                'panel': '#080b18',
                'panel-border': '#1e2240',
                'slate-850': '#1e293b',
                'slate-750': '#334155',
            },
            animation: {
                'pulse-dot': 'pulseDot 2s ease-in-out infinite',
                'fade-in-up': 'fadeInUp 1s ease-out',
                'fade-in-up-delay-1': 'fadeInUp 1s ease-out 0.2s both',
                'fade-in-up-delay-2': 'fadeInUp 1s ease-out 0.4s both',
                'fade-in-up-delay-3': 'fadeInUp 1s ease-out 0.6s both',
            },
            transitionDuration: {
                '600': '600ms',
            },
            keyframes: {
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' }
                },
                pulseDot: {
                    '0%, 100%': { opacity: '1', transform: 'scale(1)' },
                    '50%': { opacity: '0.4', transform: 'scale(0.75)' }
                }
            }
        },
    },
    plugins: [],
}
