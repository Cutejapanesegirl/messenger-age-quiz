import { useI18n } from "../i18n/context.tsx"
import Mascot from "./Mascot.tsx"

type Props = { onStart: () => void }

export default function Landing({ onStart }: Props) {
  const { copy } = useI18n()
  return (
    <main className="hero">
      <div className="hero-copy">
        <p className="kicker">{copy.landing.kicker}</p>
        <h1 className="display hero-title">
          {copy.landing.title1}
          <br />
          {copy.landing.title2}
        </h1>
        <p className="lede">{copy.landing.lede}</p>
        <button type="button" className="btn btn-wide" onClick={onStart}>
          {copy.landing.start}
        </button>
      </div>
      <div className="mascot-wrap">
        <Mascot />
      </div>
      <div className="hero-more">
        <ol className="steps">
          {copy.landing.steps.map((step, index) => (
            <li className="step" key={step}>
              <b>{index + 1}</b>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="fine">{copy.landing.fine}</p>
      </div>
    </main>
  )
}
