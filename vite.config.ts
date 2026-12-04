import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

function siteOrigin(): string | null {
  const explicit = process.env.VITE_SITE_URL?.trim().replace(/\/$/, "")
  if (explicit) return explicit
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (process.env.VERCEL_ENV === "production" && production) return `https://${production}`
  const deployment = process.env.VERCEL_URL?.trim()
  if (deployment) return `https://${deployment}`
  return null
}

function absoluteOg(): Plugin {
  return {
    name: "absolute-og",
    transformIndexHtml(html) {
      const origin = siteOrigin()
      if (!origin) {
        return html
          .replace(/\s*<meta property="og:url" content="__SITE__" \/>/, "")
          .replace(/\s*<link rel="canonical" href="__SITE__" \/>/, "")
      }
      return html
        .replaceAll('content="/og.png"', `content="${origin}/og.png"`)
        .replaceAll('content="__SITE__"', `content="${origin}/"`)
        .replaceAll('href="__SITE__"', `href="${origin}/"`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), absoluteOg()],
  server: { host: "0.0.0.0", port: 43123, strictPort: true },
  preview: { host: "0.0.0.0", port: 43123, strictPort: true },
})
