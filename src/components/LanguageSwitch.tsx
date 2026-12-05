import { LANGS, type Lang } from "../i18n/index.ts"
import { useI18n } from "../i18n/context.tsx"

const NAMES: Record<Lang, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語",
  zh: "中文",
  es: "Español",
}

export default function LanguageSwitch() {
  const { lang, setLang, copy } = useI18n()
  return (
    <div className="lang-bar">
      <label className="lang-switch">
        <span className="sr-only">{copy.langLabel}</span>
        <select
          value={lang}
          onChange={(event) => setLang(event.target.value as Lang)}
        >
          {LANGS.map((code) => (
            <option key={code} value={code}>
              {NAMES[code]}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
