import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// MPA: 各ページを個別HTMLとしてビルドする設定
export default defineConfig({
  plugins: [
    react(),
  ],
  build: {
    rollupOptions: {
      input: {
        index:       resolve(__dirname, 'index.html'),
        News:        resolve(__dirname, 'News.html'),
        Album:       resolve(__dirname, 'Album.html'),
        Member:      resolve(__dirname, 'Member.html'),
        Research:    resolve(__dirname, 'Research.html'),
        Research_EN: resolve(__dirname, 'Research_EN.html'),
        Contact:     resolve(__dirname, 'Contact.html'),
        Publication: resolve(__dirname, 'Publication.html'),
        Link:        resolve(__dirname, 'Link.html'),
      },
    },
  },
})
