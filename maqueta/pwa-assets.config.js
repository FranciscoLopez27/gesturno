// Genera los íconos de la app a partir de public/favicon.svg
import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#00705E' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#00705E' } },
  },
  images: ['public/favicon.svg'],
})
