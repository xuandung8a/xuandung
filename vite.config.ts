import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // backend chạy riêng (npm run server); đi cùng địa chỉ để cookie phiên hoạt động
  server: { proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT || 8787}` } },
  preview: { proxy: { '/api': `http://127.0.0.1:${process.env.API_PORT || 8787}` } },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
