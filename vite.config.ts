import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { weddingConfig } from './src/wedding.config.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'wedding-metadata',
      transformIndexHtml(html) {
        const values = { ...weddingConfig.meta, dawn: weddingConfig.theme.scenes.dawn }
        return html.replace(/{{(title|description|dawn)}}/g, (_, key: keyof typeof values) =>
          values[key]
            .replaceAll('&', '&amp;')
            .replaceAll('"', '&quot;')
            .replaceAll('<', '&lt;')
            .replaceAll('>', '&gt;'),
        )
      },
    },
  ],
})
