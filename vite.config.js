import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE_PATH is set by the GitHub Actions workflow:
//   "/"            for a custom domain (nitilabnepal.com) or a user site (username.github.io)
//   "/repo-name/"  for a project site (username.github.io/repo-name/)
const base = process.env.BASE_PATH ? process.env.BASE_PATH.replace(/\/?$/, '/') : '/'

// The content admin (public/admin/index.html) is a separate page, not part of the React app.
// Without this, the dev server's single-page fallback answers /admin/ with the site's 404 page.
const adminPage = () => {
  // Any address ending in /admin or /admin/ (with or without a /nitilab/ prefix) opens the admin page,
  // so both localhost:5173/admin/ and localhost:5173/nitilab/admin/ work.
  const rewrite = (req, _res, next) => {
    const m = req.url && req.url.match(/^[^?]*\/admin\/?(\?.*)?$/)
    if (m) req.url = `${base}admin/index.html${m[1] || ''}`
    next()
  }
  return {
    name: 'nitilab-admin-page',
    configureServer: (server) => { server.middlewares.use(rewrite) },
    configurePreviewServer: (server) => { server.middlewares.use(rewrite) }
  }
}

export default defineConfig({
  base,
  plugins: [adminPage(), react()],
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: { react: ['react', 'react-dom', 'react-router-dom'] }
      }
    }
  }
})
