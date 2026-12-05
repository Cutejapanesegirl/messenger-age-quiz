import type { PersonaId } from "../lib/model.ts"
import type { ServiceId, ServiceLabel } from "./ids.ts"

export const LANGS = ["ko", "en", "ja", "zh", "es"] as const
export type Lang = (typeof LANGS)[number]

export type Copy = {
  htmlLang: string
  ogLocale: string
  metaTitle: string
  metaDescription: string
  langLabel: string
  groups: {
    pc: string
    early: string
    teen: string
    community: string
    nate: string
    kakao: string
    global: string
    youth: string
    live: string
    life: string
  }
  landing: {
    kicker: string
    title1: string
    title2: string
    lede: string
    start: string
    steps: readonly [string, string, string]
    fine: string
  }
  quiz: {
    progress: string
    title: string
    hint: string
    picked: string
    none: string
    back: string
    skip: string
    next: string
    result: string
  }
  result: {
    kicker: string
    unit: string
    signature: string
    wiggle: string
    calibrated: string
    picks: string
    empty: string
    actualTitle: string
    actualSaved: string
    actualHint: string
    actualLabel: string
    placeholder: string
    apply: string
    formError: string
    shareTitle: string
    posterAlt: string
    shareX: string
    copy: string
    save: string
    shareMore: string
    copied: string
    copyFail: string
    again: string
    drawing: string
    drawFail: string
    koreaNote: string
  }
  persona: Record<PersonaId, { title: string; line: string }>
  range: { age: string; ages: string; year: string; years: string }
  spread: { few: string; tight: string; near: string; wide: string }
  ageDiff: { exact: string; one: string; close: string; older: string; younger: string }
  poster: {
    line1: string
    line2: string
    ageLabel: string
    unit: string
    around: string
    span: string
    picks: string
    emptyTitle: string
    emptyLine: string
    extra: string
    hashtag: string
    footer: string
  }
  shareWith: string
  sharePlain: string
  hashtag: string
  services: Record<ServiceId, ServiceLabel>
}
