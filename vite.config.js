import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueRouter from 'vue-router/vite'
import vueDevTools from 'vite-plugin-vue-devtools'
import { markupSlotTransform } from './src/utils/markup-slot-transform.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        // marks slot wrappers for the markup extractor (see src/utils/markup-slot-transform.js)
        compilerOptions: { nodeTransforms: [markupSlotTransform] },
      },
    }),
    vueRouter(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
