import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { CATALOGS, readStoredLang, rememberLang, resolveLang, type Copy, type Lang } from "./index.ts"

type I18nValue = {
  lang: Lang
  copy: Copy
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nValue | null>(null)

function initialLang(): Lang {
  if (typeof window === "undefined") return "ko"
  return resolveLang(window.location.search, readStoredLang(), navigator.language)
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)
  const copy = CATALOGS[lang]

  useEffect(() => {
    rememberLang(lang)
    document.documentElement.lang = copy.htmlLang
    document.title = copy.metaTitle
    setMeta("description", copy.metaDescription)
    setMetaProperty("og:title", copy.metaTitle)
    setMetaProperty("og:description", copy.metaDescription)
    setMetaProperty("og:locale", copy.ogLocale)
    setMeta("twitter:title", copy.metaTitle)
    setMeta("twitter:description", copy.metaDescription)
    setMetaProperty("og:image:alt", copy.metaTitle)
    setMeta("twitter:image:alt", copy.metaTitle)
    const ld = document.querySelector('script[type="application/ld+json"]')
    if (ld?.textContent) {
      try {
        const data = JSON.parse(ld.textContent) as { name?: string; description?: string; inLanguage?: string }
        data.name = copy.metaTitle
        data.description = copy.metaDescription
        data.inLanguage = copy.htmlLang
        ld.textContent = JSON.stringify(data)
      } catch {
        /* leave the static block */
      }
    }
  }, [lang, copy])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      copy,
      setLang(next) {
        setLangState(next)
      },
    }),
    [lang, copy],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error("useI18n outside LangProvider")
  return value
}

function setMeta(name: string, content: string) {
  const node = document.querySelector(`meta[name="${name}"]`)
  if (node) node.setAttribute("content", content)
}

function setMetaProperty(property: string, content: string) {
  const node = document.querySelector(`meta[property="${property}"]`)
  if (node) node.setAttribute("content", content)
}
