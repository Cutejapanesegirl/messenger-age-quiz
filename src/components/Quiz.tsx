import { BY_ID } from "../data/messengers.ts"
import { fill } from "../i18n/format.ts"
import { serviceLabel } from "../i18n/index.ts"
import { useI18n } from "../i18n/context.tsx"
import Glyph from "./Glyph.tsx"

type Props = {
  step: number
  ids: string[]
  selected: string[]
  onSelected: (ids: string[]) => void
  onAdvance: (picked: string[], skipped: boolean) => void
  onBack?: () => void
}

export default function Quiz({ step, ids, selected, onSelected, onAdvance, onBack }: Props) {
  const { copy } = useI18n()
  const items = ids.map((id) => BY_ID.get(id)).filter((item) => item !== undefined)

  function toggle(id: string) {
    onSelected(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id])
    try {
      navigator.vibrate?.(8)
    } catch {
      /* some browsers block haptic */
    }
  }

  return (
    <main className={onBack ? "quiz-scroll has-back" : "quiz-scroll"}>
      <header className="quiz-head">
        <p className="kicker">{fill(copy.quiz.progress, { step })}</p>
        <div
          className="dots"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={10}
          aria-valuenow={step}
          aria-label={`${step} / 10`}
        >
          {Array.from({ length: 10 }, (_, index) => (
            <span key={index} className={index < step ? "dot on" : "dot"} />
          ))}
        </div>
        <h1 className="quiz-title">{copy.quiz.title}</h1>
        <p className="hint">{copy.quiz.hint}</p>
      </header>
      <div className="grid9">
        {items.map((item) => {
          const on = selected.includes(item.id)
          const label = serviceLabel(copy, item.id)
          return (
            <button
              key={item.id}
              type="button"
              className="tile"
              aria-pressed={on}
              onClick={() => toggle(item.id)}
            >
              <span className="tile-icon" style={{ background: item.color, color: item.ink }}>
                <Glyph name={item.icon} />
                {on && <span className="tick">✓</span>}
              </span>
              <span className="tile-name">
                {label.name}
                {label.hint && <small className="tile-hint">{label.hint}</small>}
              </span>
            </button>
          )
        })}
      </div>
      <p className="picked-count" aria-live="polite">
        {selected.length > 0 ? fill(copy.quiz.picked, { n: selected.length }) : copy.quiz.none}
      </p>
      <div className="dock">
        {onBack && (
          <button type="button" className="btn btn-ghost btn-back" onClick={onBack}>
            {copy.quiz.back}
          </button>
        )}
        <div className="quiz-actions">
          <button type="button" className="btn btn-ghost" onClick={() => onAdvance(selected, true)}>
            {copy.quiz.skip}
          </button>
          <button type="button" className="btn" onClick={() => onAdvance(selected, false)}>
            {step === 10 ? copy.quiz.result : copy.quiz.next}
          </button>
        </div>
      </div>
    </main>
  )
}
