import { chooseScreen, posterior, SCREEN_COUNT, type Evidence } from "./model.ts"

export const HISTORY_TAG = "sns-quiz"

export type Frame = {
  ids: string[]
  /** Taps currently shown on this screen, including ones not submitted yet. */
  picked: string[]
  /** Answer that was submitted and used to build the following screen. */
  committed: { picked: string[]; skipped: boolean } | null
}

export type QuizPhase = "quiz" | "result"

export type QuizLocation = {
  tag: typeof HISTORY_TAG
  phase: QuizPhase
  cursor: number
  frames: Frame[]
  shift: number
}

export function samePicks(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false
  const set = new Set(a)
  return b.every((id) => set.has(id))
}

export function sameIds(a: readonly string[], b: readonly string[]): boolean {
  return a.length === b.length && a.every((id, index) => id === b[index])
}

/** Score only screens the player has left behind. The open screen does not count. */
export function scoredFrames(frames: readonly Frame[], cursor: number, phase: QuizPhase): Frame[] {
  if (phase === "result") return frames.slice()
  return frames.slice(0, Math.max(0, cursor))
}

export function evidenceFrom(frames: readonly Frame[]): Evidence[] {
  const entries: Evidence[] = []
  for (const frame of frames) {
    if (!frame.committed || frame.committed.skipped) continue
    for (const id of frame.ids) {
      entries.push({ id, picked: frame.committed.picked.includes(id) })
    }
  }
  return entries
}

export function seenFrom(frames: readonly Frame[]): string[] {
  return frames.flatMap((frame) => frame.ids)
}

export function advanceQuiz(
  frames: readonly Frame[],
  cursor: number,
  picked: readonly string[],
  skipped: boolean,
  shift: number,
): { frames: Frame[]; cursor: number; phase: QuizPhase } {
  const current = frames[cursor]
  if (!current) return { frames: frames.slice(), cursor, phase: "quiz" }
  const submitted: Frame = {
    ...current,
    picked: [...picked],
    committed: { picked: [...picked], skipped },
  }
  const same =
    current.committed !== null &&
    current.committed.skipped === skipped &&
    samePicks(current.committed.picked, picked)
  const keepTail = same && cursor + 1 < frames.length
  const head = frames.slice(0, cursor).concat(submitted)

  if (cursor >= SCREEN_COUNT - 1) {
    const nextFrames = keepTail ? head.concat(frames.slice(cursor + 1)) : head
    return { frames: nextFrames, cursor, phase: "result" }
  }

  if (keepTail) {
    return { frames: head.concat(frames.slice(cursor + 1)), cursor: cursor + 1, phase: "quiz" }
  }

  const ids = chooseScreen(seenFrom(head), posterior(evidenceFrom(head), shift))
  const next: Frame = { ids: ids.length > 0 ? ids : current.ids, picked: [], committed: null }
  return { frames: head.concat(next), cursor: cursor + 1, phase: "quiz" }
}

export function readQuizLocation(state: unknown): QuizLocation | null {
  if (!state || typeof state !== "object") return null
  const value = state as Partial<QuizLocation>
  if (value.tag !== HISTORY_TAG || (value.phase !== "quiz" && value.phase !== "result")) return null
  if (typeof value.cursor !== "number" || !Array.isArray(value.frames)) return null
  if (!Number.isFinite(value.shift)) return null
  return value as QuizLocation
}

/** Keep the live trail when it is the same screen, so later taps survive a back step. */
export function framesAfterPop(live: readonly Frame[], saved: readonly Frame[], cursor: number): Frame[] {
  const current = live[cursor]
  const snapshot = saved[cursor]
  if (current && snapshot && sameIds(current.ids, snapshot.ids)) return live.slice()
  return saved.slice()
}

export function pageHref(): string {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`
}
