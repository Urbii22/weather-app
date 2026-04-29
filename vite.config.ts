import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const config = {
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts'
  }
};

export default defineConfig(config as any);
