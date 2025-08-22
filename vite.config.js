import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: true,
    hmr: {
      clientPort: 443,
    },
    watch: {
      usePolling: true,
    },
    allowedHosts: [
      // Add your local development host here if needed, e.g., 'your-local-ip'
      // For sandbox environment, this was '5173-ij00zlen3lbpf5zsmsu7e-f6e7a799.manusvm.computer'
    ]
  },
})
