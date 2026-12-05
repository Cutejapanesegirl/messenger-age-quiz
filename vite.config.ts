import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, loadEnv, type Plugin } from "vite"

export const DEFAULT_SITE_URL = "https://cutejapanesegirl.github.io/messenger-age-quiz"

function siteOrigin(mode: string): string {
  const env = loadEnv(mode, process.cwd(), "")
  const explicit = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || DEFAULT_SITE_URL)
    .trim()
    .replace(/\/$/, "")
  return explicit
}

function absoluteOg(origin: string): Plugin {
  const image = `${origin}/og.png`
  return {
    name: "absolute-og",
    transformIndexHtml: {
      order: "post",
      handler(html) {
        return html
          .replaceAll('content="/og.png"', `content="${image}"`)
          .replaceAll('content="/messenger-age-quiz/og.png"', `content="${image}"`)
          .replaceAll('content="__SITE__"', `content="${origin}/"`)
          .replaceAll('href="__SITE__"', `href="${origin}/"`)
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const origin = siteOrigin(mode)
  return {
    base: "/messenger-age-quiz/",
    plugins: [react(), tailwindcss(), absoluteOg(origin)],
    server: { host: "0.0.0.0", port: 43123, strictPort: true },
    preview: { host: "0.0.0.0", port: 43123, strictPort: true },
  }
})
