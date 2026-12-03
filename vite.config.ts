import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Vite 构建配置
 * 使用相对 base 路径以同时兼容本地预览与 GitHub Pages 子路径部署
 */
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
