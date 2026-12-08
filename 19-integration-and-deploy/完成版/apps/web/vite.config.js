import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 刻意不設定 server.proxy：proxy 會讓瀏覽器以為前端和 API 是同一個來源，
// 本機看不到 CORS 錯誤，部署後才冒出來。這個單元要的是先看到錯誤、再修好它。
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // 5173 被占用時直接報錯，不要自動換到 5174：API 的 CLIENT_URL 只允許 5173
    strictPort: true,
  },
})
