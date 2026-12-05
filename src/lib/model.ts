import { BY_ID, FIRST_IDS, MESSENGERS, type Messenger } from "../data/messengers.ts"

/**
 * Birth-year quiz model.
 *
 * Each service has a popularity window and the ages that actually used it.
 * P(used | birth year) is the best year in that overlap: popularity × age fit × penetration.
 * Taps are soft evidence (people forget, or tap for fun). Skipped screens are ignored.
 * Unshown services are missing data, not "never used".
 * The next screen picks unused items whose P(used) varies most across the current posterior.
 */

export const MIN_YEAR = 1952
export const MAX_YEAR = 2016
export const NOW_YEAR = 2026
export const SCREEN_COUNT = 10
export const PER_SCREEN = 9

const YEARS: number[] = []
for (let year = MIN_YEAR; year <= MAX_YEAR; year++) YEARS.push(year)

const TAP_FLOOR = 0.06
const TAP_SLOPE = 0.9
const TAP_EXP = 0.78
const MISS_FLOOR = 0.985
const MISS_SLOPE = 0.7
const MISS_EXP = 0.4

export type Evidence = { id: string; picked: boolean }

export type Summary = {
  birth: number
  low: number
  high: number
  age: number
  ageYoung: number
  ageOld: number
}

export type Persona = { title: string; line: string }

const PERSONAS: { maxAge: number; title: string; line: string }[] = [
  { maxAge: 12, title: "숏폼 원어민", line: "틱톡이 모국어. 카카오톡은 가족이 깔아 준 창이에요." },
  { maxAge: 15, title: "릴스 우체부", line: "답장은 틱톡과 인스타그램으로. 제페토가 방과 후 운동장이에요." },
  { maxAge: 18, title: "서버를 여는 사람", line: "반 단체방보다 디스코드 채널이 먼저인 적이 많아요." },
  { maxAge: 22, title: "시간표의 주인", line: "에브리타임으로 공강을 찾고, 약속은 인스타그램으로 굳혀요." },
  { maxAge: 26, title: "노란 창의 원주민", line: "첫 SNS가 카카오톡. 네이트온은 가족사진 속 이야기예요." },
  { maxAge: 30, title: "페북과 카스 사이", line: "페이스북에 일상을 올리고, 카카오스토리로 친척에게 인사하던 때예요." },
  { maxAge: 34, title: "한 줄의 사람", line: "미투데이와 트위터에 오늘 기분을 올리던 버릇이 손끝에 남았어요." },
  { maxAge: 38, title: "도토리 백만장자", line: "미니홈피 파도타기가 저녁 일과. BGM이 나와야 집에 도착한 기분이었어요." },
  { maxAge: 43, title: "아바타 옷장", line: "세이클럽 옷이 패션이고, 버디버디 알림음이 아직 귓가에 있어요." },
  { maxAge: 49, title: "초록 창의 사람", line: "MSN 창이 켜져 있어야 방에 사람이 있던 시절의 사람이에요." },
  { maxAge: 58, title: "동호회 고인물", line: "하이텔·나우누리. 모뎀 소리 다음에 사람이 모이던 때예요." },
  { maxAge: 200, title: "PC통신의 시인", line: "천리안과 하이텔. 전화요금 고지서가 곧 외출 기록이던 때예요." },
]

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n))
}

function popularity(year: number, item: Messenger): number {
  if (year < item.start || year > item.end) return 0
  if (year >= item.peak0 && year <= item.peak1) return 1
  if (year < item.peak0) {
    const span = item.peak0 - item.start
    if (span <= 0) return 1
    return 0.3 + 0.7 * ((year - item.start) / span)
  }
  const span = item.end - item.peak1
  if (span <= 0) return 1
  return 0.25 + 0.75 * ((item.end - year) / span)
}

function ageFit(age: number, item: Messenger): number {
  let best = 0
  for (const band of item.bands) {
    if (age < band.min || age > band.max) continue
    let fit = band.weight
    if (age < band.prime0) {
      const span = band.prime0 - band.min
      fit = span <= 0 ? band.weight : band.weight * ((age - band.min) / span)
    } else if (age > band.prime1) {
      const span = band.max - band.prime1
      fit = span <= 0 ? band.weight : band.weight * ((band.max - age) / span)
    }
    if (fit > best) best = fit
  }
  return best
}

function rawPUsed(birth: number, item: Messenger): number {
  const from = Math.max(item.start, birth + 6)
  const to = Math.min(item.end, birth + 80)
  let best = 0
  for (let year = from; year <= to; year++) {
    const age = year - birth
    const p = popularity(year, item) * ageFit(age, item) * item.pen
    if (p > best) best = p
  }
  return Math.min(0.98, best)
}

const P: number[][] = MESSENGERS.map((item) => YEARS.map((year) => rawPUsed(year, item)))
const indexById = new Map(MESSENGERS.map((item, index) => [item.id, index]))
const meanP = P.map((row) => row.reduce((sum, value) => sum + value, 0) / row.length)

function priorAt(year: number): number {
  const age = NOW_YEAR - year
  if (age < 9 || age > 80) return 0.08
  const plateau = age >= 13 && age <= 64 ? 1 : 0.62
  const quizTaker = Math.exp(-0.5 * ((age - 27) / 20) ** 2)
  return 0.7 * plateau + 0.5 * quizTaker
}

function yearIndex(year: number): number {
  return year - MIN_YEAR
}

export function probabilityUsed(birth: number, id: string): number {
  const index = indexById.get(id)
  if (index === undefined) return 0
  const yi = yearIndex(birth)
  if (yi < 0 || yi >= YEARS.length) return 0
  return P[index][yi]
}

export function posterior(evidence: readonly Evidence[], shift = 0): number[] {
  const logw = new Array<number>(YEARS.length)
  let max = -Infinity
  for (let i = 0; i < YEARS.length; i++) {
    let lw = Math.log(priorAt(YEARS[i] - shift))
    for (const entry of evidence) {
      const index = indexById.get(entry.id)
      if (index === undefined) continue
      const p = P[index][i]
      const raw = entry.picked ? TAP_FLOOR + TAP_SLOPE * p : MISS_FLOOR - MISS_SLOPE * p
      lw += Math.log(raw) * (entry.picked ? TAP_EXP : MISS_EXP)
    }
    logw[i] = lw
    if (lw > max) max = lw
  }
  const weights = logw.map((value) => Math.exp(value - max))
  const total = weights.reduce((sum, value) => sum + value, 0)
  return weights.map((value) => value / total)
}

function quantile(weights: readonly number[], q: number): number {
  let cumulative = 0
  for (let i = 0; i < weights.length; i++) {
    cumulative += weights[i]
    if (cumulative >= q) return YEARS[i]
  }
  return YEARS[YEARS.length - 1]
}

export function summarize(weights: readonly number[]): Summary {
  const low = quantile(weights, 0.1)
  const birth = quantile(weights, 0.5)
  const high = quantile(weights, 0.9)
  return {
    birth,
    low,
    high,
    age: NOW_YEAR - birth,
    ageYoung: NOW_YEAR - high,
    ageOld: NOW_YEAR - low,
  }
}

export function rangeLabel(summary: Summary): string {
  const years = summary.low === summary.high ? `${summary.low}년생` : `${summary.low}–${summary.high}년생`
  const ages =
    summary.ageYoung === summary.ageOld
      ? `만 ${summary.ageYoung}세`
      : `만 ${summary.ageYoung}–${summary.ageOld}세`
  return `${ages} · ${years}`
}

export function spreadCopy(summary: Summary, pickedCount: number): string {
  const spread = summary.high - summary.low
  if (pickedCount < 3) return "고른 SNS가 적어서, 범위가 넓게 남았어요."
  if (spread <= 4) return "꽤 또렷한 편이에요."
  if (spread <= 8) return "이 연도대 근처로 보여요."
  return "폭이 아직 넓어요. 옛 앱과 요즘 앱이 함께 섞여 있어요."
}

export function personaFor(age: number): Persona {
  return PERSONAS.find((persona) => age <= persona.maxAge) ?? PERSONAS[PERSONAS.length - 1]
}

export function signatureItem(pickedIds: readonly string[], birth: number): Messenger | null {
  let best: Messenger | null = null
  let bestScore = 0
  const yi = yearIndex(birth)
  for (const id of pickedIds) {
    const index = indexById.get(id)
    const item = BY_ID.get(id)
    if (index === undefined || !item || yi < 0 || yi >= YEARS.length) continue
    const rarity = 1 - meanP[index]
    const score = P[index][yi] * (0.35 + rarity)
    if (score > bestScore) {
      bestScore = score
      best = item
    }
  }
  return best
}

function infoScore(index: number, weights: readonly number[]): number {
  const row = P[index]
  let mean = 0
  for (let i = 0; i < weights.length; i++) mean += weights[i] * row[i]
  let variance = 0
  for (let i = 0; i < weights.length; i++) {
    const delta = row[i] - mean
    variance += weights[i] * delta * delta
  }
  const answerable = mean < 0.05 ? 0.35 : mean > 0.93 ? 0.4 : 1
  return variance * answerable * (0.62 + 0.38 * MESSENGERS[index].fame)
}

export function chooseScreen(seen: readonly string[], weights: readonly number[], count = PER_SCREEN): string[] {
  const seenSet = new Set(seen)
  const scored = MESSENGERS.map((item, index) => ({ item, index, score: infoScore(index, weights) }))
    .filter((entry) => !seenSet.has(entry.item.id))
    .sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))

  const picked: Messenger[] = []
  const eraCount = new Map<string, number>()
  const deferred: Messenger[] = []
  for (const entry of scored) {
    const used = eraCount.get(entry.item.era) ?? 0
    if (used >= 2) {
      deferred.push(entry.item)
      continue
    }
    picked.push(entry.item)
    eraCount.set(entry.item.era, used + 1)
    if (picked.length === count) break
  }
  if (picked.length < count) {
    for (const item of deferred) {
      picked.push(item)
      if (picked.length === count) break
    }
  }
  return picked.map((item) => item.id)
}

export function firstScreen(): string[] {
  return [...FIRST_IDS]
}

const SHIFT_KEY = "messenger-age-shift-v1"

export function loadShift(): number {
  try {
    const value = Number(localStorage.getItem(SHIFT_KEY))
    if (!Number.isFinite(value)) return 0
    return clamp(value, -4, 4)
  } catch {
    return 0
  }
}

/** error is actualBirth - estimatedBirth. Negative means we guessed too young. */
export function saveShift(estimatedBirth: number, actualAge: number): number {
  const actualBirth = NOW_YEAR - actualAge
  const error = actualBirth - estimatedBirth
  const prev = loadShift()
  const next = clamp(prev * 0.45 + clamp(error, -6, 6) * 0.4, -4, 4)
  const rounded = Math.round(next * 100) / 100
  try {
    localStorage.setItem(SHIFT_KEY, String(rounded))
  } catch {
    /* private mode */
  }
  return rounded
}

export function ageDiffCopy(estimatedAge: number, actualAge: number): string {
  const delta = estimatedAge - actualAge
  const gap = Math.abs(delta)
  if (delta === 0) return "정확히 맞혔어요. SNS가 주민등록증을 대신하네요."
  if (gap === 1) return "한 살 차이예요. 생일 전후만 비껴갔어요."
  if (gap <= 3) return `${gap}살 차이. 거의 맞힌 셈이에요.`
  if (delta > 0) return `SNS 나이가 ${delta}살 더 많아요. 옛 서비스를 또렷이 기억하는 편이에요.`
  return `SNS 나이가 ${gap}살 더 어려요. 새 서비스를 빨리 집어드는 편이에요.`
}

export type SimResult = {
  summary: Summary
  screens: string[][]
  picked: string[]
}

export function simulateQuiz(trueBirth: number, taps: (item: Messenger, pUsed: number) => boolean, shift = 0): SimResult {
  const seen: string[] = []
  const evidence: Evidence[] = []
  const screens: string[][] = []
  for (let screen = 0; screen < SCREEN_COUNT; screen++) {
    const ids = screen === 0 ? firstScreen() : chooseScreen(seen, posterior(evidence, shift), PER_SCREEN)
    screens.push(ids)
    for (const id of ids) {
      const item = BY_ID.get(id)
      if (!item) continue
      const picked = taps(item, probabilityUsed(trueBirth, id))
      evidence.push({ id, picked })
      seen.push(id)
    }
  }
  return {
    summary: summarize(posterior(evidence, shift)),
    screens,
    picked: evidence.filter((entry) => entry.picked).map((entry) => entry.id),
  }
}
