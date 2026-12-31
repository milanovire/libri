import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const src = fileURLToPath(new URL('./src', import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@app': `${src}/app`,
      '@pages': `${src}/pages`,
      '@widgets': `${src}/widgets`,
      '@entities': `${src}/entities`,
      '@shared': `${src}/shared`,
      '@assets': `${src}/assets`,
    },
  },
});
