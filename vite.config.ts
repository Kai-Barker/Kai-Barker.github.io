import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { imagetools } from 'vite-imagetools'
import { cleanPhotos } from './scripts/clean-photos.ts'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [cleanPhotos(), react(), imagetools()],
  build: { copyPublicDir: !isSsrBuild },
}))
