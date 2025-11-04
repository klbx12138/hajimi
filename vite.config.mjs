import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
    server: {
    host: true, // 或者指定具体的 IP 地址，例如 '192.168.1.100'
  },
});