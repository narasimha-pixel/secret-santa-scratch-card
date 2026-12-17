
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { oxlint } from 'vite-plugin-oxlint'

export default defineConfig({
  plugins: [react(), oxlint()],
  base: '/secret-santa-scratch-card/',
})
