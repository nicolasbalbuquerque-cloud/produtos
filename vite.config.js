import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // Força o Vite a pré-compilar o React ignorando problemas de caminhos locais
    include: ['react', 'react-dom', 'react-dom/client'],
  },
})