import { defineConfig } from 'vite';

export default defineConfig({
  base: '/PYAAR-EXE/',
});
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

export default defineConfig({
  configFile: false,
  plugins: [],
  css: {
    postcss: {
      plugins: [tailwindcss(), autoprefixer()]
    }
  },
  server: {
    host: "0.0.0.0",
    strictPort: true
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: false
  }
});
