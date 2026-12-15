import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' permette di pubblicare il sito anche in una sottocartella (GitHub Pages)
export default defineConfig({ plugins: [react()], base: './' });
