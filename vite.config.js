import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Replace '/JewellsOfWisdom/' with your repository name if different.
export default defineConfig({
  base: '/JewellsOfWisdom/',
  plugins: [react()],
})
