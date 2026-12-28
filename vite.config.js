import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

function keepAppScriptEager() {
    return {
        name: 'keep-app-script-eager',
        transformIndexHtml: {
            order: 'post',
            handler(html) {
                return html.replace(
                    /<script type="module"([^>]*src="\/assets\/[^"]+\.js"[^>]*)>/g,
                    (match, attrs) => match.includes('data-cfasync')
                        ? match
                        : `<script type="module"${attrs} data-cfasync="false">`
                )
            },
        },
    }
}

function inlineCss() {
    return {
        name: 'inline-css',
        apply: 'build',
        enforce: 'post',
        transformIndexHtml: {
            order: 'post',
            handler(html, ctx) {
                if (!ctx.bundle) return html

                let nextHtml = html
                for (const [fileName, asset] of Object.entries(ctx.bundle)) {
                    if (asset.type !== 'asset' || !fileName.endsWith('.css')) continue

                    const href = `/${fileName}`
                    const linkTag = new RegExp(`<link[^>]+href="${href}"[^>]*>`)
                    nextHtml = nextHtml.replace(linkTag, `<style>${asset.source}</style>`)
                    delete ctx.bundle[fileName]
                }

                return nextHtml
            },
        },
    }
}

export default defineConfig({
    plugins: [vue(), inlineCss(), keepAppScriptEager()],
    publicDir: 'public', // Ensure public files are copied
    server: {
        port: 3000,
        open: true
    },
    build: {
        target: 'es2020',
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: false, // Disable sourcemaps for production
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['vue']
                },
                // Optimize chunk sizes
                chunkFileNames: 'assets/[name]-[hash].js',
                entryFileNames: 'assets/[name]-[hash].js',
                assetFileNames: 'assets/[name]-[hash].[ext]'
            }
        },
        minify: 'terser',
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
                pure_funcs: ['console.log', 'console.info', 'console.debug'],
                passes: 2 // Multiple passes for better compression
            },
            mangle: {
                safari10: true
            }
        },
        // Enable CSS code splitting
        cssCodeSplit: true,
        // Optimize assets
        assetsInlineLimit: 4096 // Inline assets smaller than 4kb
    },
    css: {
        postcss: './postcss.config.js'
    },
    esbuild: {
        target: 'es2020'
    }
}) 