
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    // Tiêm biến API_KEY từ môi trường build vào ứng dụng
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY)
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    commonjsOptions: {
      include: [/pptxgenjs/, /node_modules/]
    }
  },
  optimizeDeps: {
    include: ['pptxgenjs']
  }
});
