import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
    plugins: [vue()],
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