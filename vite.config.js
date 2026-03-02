/* eslint-disable no-undef */
import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // load env variables based on the current mode (development/production)
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        // absolute path alias
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      proxy: {
        '/dev': {
          target: env.VITE_API_TARGET, 
          changeOrigin: true, // trick the server to think the request comes from its own domain
          secure: false, // ignore ssl/https errors
          rewrite: (path) => path.replace(/^\/dev/, '')
        }
      }
    }
  }
})