import { defineConfig } from 'vite'




// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  server: {
    open: '/control.html',   // opens the streamer's page on npm run dev
  },
  build: {
    rollupOptions: {
      input: {
        overlay: 'overlay.html',
        control: 'control.html',
      },
    },
  },
})
