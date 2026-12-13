import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// El build ocupa el lugar del bundle actual (assets/main.js + assets/main.css)
// para integrarse en el repo sin tocar las paginas estaticas.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        entryFileNames: 'assets/main.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/main[extname]',
      },
    },
  },
  server: { port: 5173 },
})
