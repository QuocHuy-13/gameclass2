import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/').pop()

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'production' && repositoryName ? `/${repositoryName}/` : '/',
}))
