import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'

// As páginas são montadas no servidor, com o conteúdo lido do painel pelo MCP.
export default defineConfig({
  site: 'https://artigos-estevam.vercel.app',
  output: 'server',
  adapter: vercel(),
  integrations: [react()],
})
