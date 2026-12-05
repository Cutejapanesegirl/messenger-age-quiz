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

export const PERSONA_STEPS = [
  [12, "p12"],
  [15, "p15"],
  [18, "p18"],
  [22, "p22"],
  [26, "p26"],
  [30, "p30"],
  [34, "p34"],
  [38, "p38"],
  [43, "p43"],
  [49, "p49"],
  [58, "p58"],
  [200, "p200"],
] as const

export type PersonaId = (typeof PERSONA_STEPS)[number][1]

export function personaId(age: number): PersonaId {
  for (const [max, id] of PERSONA_STEPS) if (age <= max) return id
  return "p200"
}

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
