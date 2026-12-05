import { useMemo, useState } from "react"
import Landing from "./components/Landing.tsx"
import Quiz from "./components/Quiz.tsx"
import Result from "./components/Result.tsx"
import {
  chooseScreen,
  firstScreen,
  loadShift,
  posterior,
  SCREEN_COUNT,
  summarize,
  type Evidence,
} from "./lib/model.ts"

type Phase = "land" | "quiz" | "result"

export default function App() {
  const [phase, setPhase] = useState<Phase>("land")
  const [step, setStep] = useState(1)
  const [seen, setSeen] = useState<string[]>([])
  const [evidence, setEvidence] = useState<Evidence[]>([])
  const [current, setCurrent] = useState<string[]>(() => firstScreen())
  const [shift, setShift] = useState(0)

  const summary = useMemo(() => summarize(posterior(evidence, shift)), [evidence, shift])

  function start() {
    const nextShift = loadShift()
    setShift(nextShift)
    setSeen([])
    setEvidence([])
    setCurrent(firstScreen())
    setStep(1)
    setPhase("quiz")
    window.scrollTo(0, 0)
  }

  function advance(picked: string[], skipped: boolean) {
    const nextSeen = seen.concat(current)
    const nextEvidence = skipped
      ? evidence
      : evidence.concat(current.map((id) => ({ id, picked: picked.includes(id) })))
    if (step >= SCREEN_COUNT) {
      setSeen(nextSeen)
      setEvidence(nextEvidence)
      setPhase("result")
      window.scrollTo(0, 0)
      return
    }
    const nextIds = chooseScreen(nextSeen, posterior(nextEvidence, shift))
    setSeen(nextSeen)
    setEvidence(nextEvidence)
    setCurrent(nextIds.length > 0 ? nextIds : current)
    setStep(step + 1)
    window.scrollTo(0, 0)
  }

  return (
    <div className="page">
      {phase === "land" && <Landing onStart={start} />}
      {phase === "quiz" && <Quiz key={step} step={step} ids={current} onAdvance={advance} />}
      {phase === "result" && (
        <Result summary={summary} pickedIds={evidence.filter((entry) => entry.picked).map((entry) => entry.id)} calibrated={shift !== 0} onAgain={start} />
      )}
    </div>
  )
}
