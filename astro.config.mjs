import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://takapi327.github.io',
  base: '/honno-pages',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
})
