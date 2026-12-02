import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const require = createRequire(import.meta.url)
let router = './src/router-react.tsx'
try { require.resolve('react-router') } catch { router = './src/router-native.tsx' }

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { 'store-router': fileURLToPath(new URL(router, import.meta.url)) } },
})
