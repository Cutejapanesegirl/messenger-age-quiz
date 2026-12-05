import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

/** Origin with no trailing slash, or null when URLs should stay root-relative. */
function resolveSiteUrl(): string | null {
  const explicit = process.env.VITE_SITE_URL?.trim()
  if (explicit) return explicit.replace(/\/+$/, "")
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
  if (production) {
    const withProtocol = /^https?:\/\//i.test(production) ? production : `https://${production}`
    return withProtocol.replace(/\/+$/, "")
  }
  return null
}

function siteHtml(origin: string | null): Plugin {
  const page = origin ? `${origin}/` : "/"
  const image = origin ? `${origin}/og.png` : null
  return {
    name: "site-url",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        let next = html
          .replaceAll('content="__SITE__"', `content="${page}"`)
          .replaceAll('href="__SITE__"', `href="${page}"`)
        if (image) next = next.replaceAll(/content="[^"]*og\.png"/g, `content="${image}"`)
        return next
      },
    },
  }
}

export default defineConfig(() => {
  const origin = resolveSiteUrl()
  // loadEnv runs after this function and lets process.env override .env files,
  // so share links see the same origin as the meta tags (including the Vercel host).
  if (origin && !process.env.VITE_SITE_URL?.trim()) process.env.VITE_SITE_URL = origin
  return {
    base: process.env.VITE_BASE?.trim() || "/",
    plugins: [react(), tailwindcss(), siteHtml(origin)],
    server: { host: "0.0.0.0", port: 43123, strictPort: true },
    preview: { host: "0.0.0.0", port: 43123, strictPort: true },
  }
})
