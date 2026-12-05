import { useEffect, useMemo, useState } from "react"
import Landing from "./components/Landing.tsx"
import Quiz from "./components/Quiz.tsx"
import Result from "./components/Result.tsx"
import { firstScreen, loadShift, posterior, summarize } from "./lib/model.ts"
import {
  advanceQuiz,
  evidenceFrom,
  framesAfterPop,
  HISTORY_TAG,
  pageHref,
  readQuizLocation,
  scoredFrames,
  type Frame,
  type QuizLocation,
  type QuizPhase,
} from "./lib/quiz-nav.ts"

type Phase = "land" | QuizPhase

function freshFrame(): Frame {
  return { ids: firstScreen(), picked: [], committed: null }
}

function locationOf(phase: QuizPhase, cursor: number, frames: Frame[], shift: number): QuizLocation {
  return { tag: HISTORY_TAG, phase, cursor, frames, shift }
}

export default function App() {
  const restored = readQuizLocation(typeof history === "undefined" ? null : history.state)
  const [phase, setPhase] = useState<Phase>(restored?.phase ?? "land")
  const [frames, setFrames] = useState<Frame[]>(restored?.frames ?? [freshFrame()])
  const [cursor, setCursor] = useState(restored?.cursor ?? 0)
  const [shift, setShift] = useState(restored?.shift ?? 0)

  const scored = useMemo(
    () => (phase === "land" ? [] : scoredFrames(frames, cursor, phase)),
    [frames, cursor, phase],
  )
  const evidence = useMemo(() => evidenceFrom(scored), [scored])
  const summary = useMemo(() => summarize(posterior(evidence, shift)), [evidence, shift])
  const current = frames[cursor]

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual"
    function onPop(event: PopStateEvent) {
      const saved = readQuizLocation(event.state)
      if (!saved) {
        setPhase("land")
        return
      }
      setShift(saved.shift)
      setPhase(saved.phase)
      setCursor(saved.cursor)
      setFrames((live) => framesAfterPop(live, saved.frames, saved.cursor))
      window.scrollTo(0, 0)
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  useEffect(() => {
    if (phase === "land") return
    const state = readQuizLocation(history.state)
    if (!state || state.cursor !== cursor || state.phase !== phase) return
    history.replaceState(locationOf(phase, cursor, frames, shift), "", pageHref())
  }, [frames, cursor, phase, shift])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [phase, cursor])

  function pushQuiz(
    nextPhase: QuizPhase,
    nextCursor: number,
    nextFrames: Frame[],
    nextShift: number,
    rewriteLeaving: boolean,
  ) {
    if (rewriteLeaving && readQuizLocation(history.state)) {
      history.replaceState(locationOf("quiz", cursor, nextFrames, nextShift), "", pageHref())
    }
    history.pushState(locationOf(nextPhase, nextCursor, nextFrames, nextShift), "", pageHref())
  }

  function start() {
    const nextShift = loadShift()
    const nextFrames = [freshFrame()]
    setShift(nextShift)
    setFrames(nextFrames)
    setCursor(0)
    setPhase("quiz")
    pushQuiz("quiz", 0, nextFrames, nextShift, false)
  }

  function setPicked(picked: string[]) {
    setFrames((prev) => prev.map((frame, index) => (index === cursor ? { ...frame, picked } : frame)))
  }

  function advance(picked: string[], skipped: boolean) {
    const next = advanceQuiz(frames, cursor, picked, skipped, shift)
    setFrames(next.frames)
    setCursor(next.cursor)
    setPhase(next.phase)
    pushQuiz(next.phase, next.cursor, next.frames, shift, true)
  }

  function back() {
    if (phase === "land" || (phase === "quiz" && cursor === 0)) return
    if (readQuizLocation(history.state)) {
      history.back()
      return
    }
  }

  const showBack = phase === "result" || (phase === "quiz" && cursor > 0)

  return (
    <div className="page">
      {phase === "land" && <Landing onStart={start} />}
      {phase === "quiz" && current && (
        <Quiz
          step={cursor + 1}
          ids={current.ids}
          selected={current.picked}
          onSelected={setPicked}
          onAdvance={advance}
          onBack={showBack ? back : undefined}
        />
      )}
      {phase === "result" && (
        <Result
          summary={summary}
          pickedIds={evidence.filter((entry) => entry.picked).map((entry) => entry.id)}
          calibrated={shift !== 0}
          onAgain={start}
          onBack={back}
        />
      )}
    </div>
  )
}
