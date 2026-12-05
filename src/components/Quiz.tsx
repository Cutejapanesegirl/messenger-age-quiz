import { BY_ID } from "../data/messengers.ts"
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
        <p className="kicker">10장 중 {step}장</p>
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
        <h1 className="quiz-title">써본 것만 눌러 주세요</h1>
        <p className="hint">안 써봤으면 비워 두고 다음. 이름이 가물가물하면 건너뛰기.</p>
      </header>
      <div className="grid9">
        {items.map((item) => {
          const on = selected.includes(item.id)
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
              <span className="tile-name">{item.name}</span>
            </button>
          )
        })}
      </div>
      <p className="picked-count" aria-live="polite">
        {selected.length > 0 ? `${selected.length}개 골랐어요` : "아직 고른 게 없어요"}
      </p>
      <div className="dock">
        {onBack && (
          <button type="button" className="btn btn-ghost btn-back" onClick={onBack}>
            ← 이전
          </button>
        )}
        <div className="quiz-actions">
          <button type="button" className="btn btn-ghost" onClick={() => onAdvance(selected, true)}>
            건너뛰기
          </button>
          <button type="button" className="btn" onClick={() => onAdvance(selected, false)}>
            {step === 10 ? "결과 보기" : "다음"}
          </button>
        </div>
      </div>
    </main>
  )
}
