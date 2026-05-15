import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  optimizeDeps: {
    include: ['deck.gl', '@deck.gl/layers', '@flowmap.gl/layers', '@flowmap.gl/data'],
  },
});
