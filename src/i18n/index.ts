import { MESSENGERS } from "../data/messengers.ts"
import { pageHref } from "../lib/quiz-nav.ts"
import en from "./en.ts"
import es from "./es.ts"
import { fill } from "./format.ts"
import { SERVICE_IDS, type ServiceId } from "./ids.ts"
import ja from "./ja.ts"
import ko from "./ko.ts"
import type { Copy, Lang } from "./types.ts"
import zh from "./zh.ts"

export const CATALOGS: Record<Lang, Copy> = { ko, en, ja, zh, es }
export { fill }
export type { Copy, Lang } from "./types.ts"
export { LANGS } from "./types.ts"

const STORAGE_KEY = "sns-quiz-lang"

const dataIds = new Set(MESSENGERS.map((item) => item.id))
if (dataIds.size !== SERVICE_IDS.length) {
  throw new Error(`service id count ${dataIds.size} != ${SERVICE_IDS.length}`)
}
for (const id of SERVICE_IDS) {
  if (!dataIds.has(id)) throw new Error(`service id not in quiz data: ${id}`)
  for (const lang of Object.keys(CATALOGS) as Lang[]) {
    if (!CATALOGS[lang].services[id]) throw new Error(`missing ${lang} label for ${id}`)
  }
}

export function isLang(value: string | null | undefined): value is Lang {
  return value === "ko" || value === "en" || value === "ja" || value === "zh" || value === "es"
}

export function detectLang(language: string | undefined): Lang {
  const tag = (language ?? "").toLowerCase()
  if (tag.startsWith("ko")) return "ko"
  if (tag.startsWith("ja")) return "ja"
  if (tag.startsWith("zh")) return "zh"
  if (tag.startsWith("es")) return "es"
  if (tag.startsWith("en")) return "en"
  return "en"
}

export function resolveLang(search: string, stored: string | null, navigatorLanguage: string | undefined): Lang {
  const param = new URLSearchParams(search).get("lang")
  if (isLang(param)) return param
  if (isLang(stored)) return stored
  return detectLang(navigatorLanguage)
}

export function readStoredLang(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function rememberLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    /* private mode */
  }
  const url = new URL(window.location.href)
  if (url.searchParams.get("lang") === lang) return
  url.searchParams.set("lang", lang)
  const next = `${url.pathname}${url.search}${url.hash}`
  if (next !== pageHref()) history.replaceState(history.state, "", next)
}

export function serviceLabel(copy: Copy, id: string) {
  const label = copy.services[id as ServiceId]
  return label ?? { name: id, mark: id }
}
