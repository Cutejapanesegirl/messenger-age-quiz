import { useEffect, useMemo, useState, type FormEvent } from "react"
import { BY_ID } from "../data/messengers.ts"
import { useI18n } from "../i18n/context.tsx"
import { fill } from "../i18n/format.ts"
import { serviceLabel } from "../i18n/index.ts"
import type { Copy } from "../i18n/types.ts"
import { personaId, saveShift, signatureItem, type Summary } from "../lib/model.ts"
import { pageUrl, renderPoster } from "../lib/poster.ts"
import Glyph from "./Glyph.tsx"

type Props = {
  summary: Summary
  pickedIds: string[]
  calibrated: boolean
  onAgain: () => void
  onBack: () => void
}

export default function Result({ summary, pickedIds, calibrated, onAgain, onBack }: Props) {
  const { lang, copy } = useI18n()
  const persona = copy.persona[personaId(summary.age)]
  const signature = signatureItem(pickedIds, summary.birth)
  const signatureName = signature ? serviceLabel(copy, signature.id).name : null
  const picks = useMemo(
    () => pickedIds.map((id) => BY_ID.get(id)).filter((item) => item !== undefined),
    [pickedIds],
  )
  const text = signatureName
    ? fill(copy.shareWith, { age: summary.age, title: persona.title, name: signatureName })
    : fill(copy.sharePlain, { age: summary.age, title: persona.title })
  const [posterUrl, setPosterUrl] = useState<string | null>(null)
  const [posterError, setPosterError] = useState(false)
  const [copyState, setCopyState] = useState<"idle" | "done" | "fail">("idle")
  const [actual, setActual] = useState("")
  const [feedback, setFeedback] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const canNativeShare = typeof navigator !== "undefined" && typeof navigator.share === "function"

  useEffect(() => {
    let cancel = false
    renderPoster({
      age: summary.age,
      low: summary.low,
      high: summary.high,
      title: persona.title,
      line: persona.line,
      picks: picks.map((item) => {
        const label = serviceLabel(copy, item.id)
        return { name: label.name, mark: label.mark, color: item.color, ink: item.ink }
      }),
      copy: {
        line1: copy.poster.line1,
        line2: copy.poster.line2,
        ageLabel: copy.poster.ageLabel,
        unit: copy.poster.unit,
        years:
          summary.low === summary.high
            ? fill(copy.poster.around, { year: summary.low })
            : fill(copy.poster.span, { low: summary.low, high: summary.high }),
        picks: copy.poster.picks,
        emptyTitle: copy.poster.emptyTitle,
        emptyLine: copy.poster.emptyLine,
        extra: fill(copy.poster.extra, { n: Math.max(0, picks.length - 12) }),
        hashtag: copy.poster.hashtag,
        footer: copy.poster.footer,
      },
    })
      .then((url) => {
        if (!cancel) setPosterUrl(url)
      })
      .catch(() => {
        if (!cancel) setPosterError(true)
      })
    return () => {
      cancel = true
    }
  }, [summary, persona.title, persona.line, picks, copy])

  function shareOnX() {
    const intent = new URL("https://x.com/intent/tweet")
    intent.searchParams.set("text", `${text}\n${copy.hashtag}`)
    intent.searchParams.set("url", pageUrl())
    window.open(intent.toString(), "_blank", "noopener,noreferrer")
  }

  async function copyLink() {
    const payload = `${text}\n${pageUrl()}\n${copy.hashtag}`
    try {
      await navigator.clipboard.writeText(payload)
      setCopyState("done")
    } catch {
      setCopyState("fail")
    }
  }

  function download() {
    if (!posterUrl) return
    const link = document.createElement("a")
    link.href = posterUrl
    link.download = "sns-age.png"
    link.click()
  }

  async function nativeShare() {
    const payload = `${text}\n${copy.hashtag}`
    try {
      if (posterUrl && navigator.canShare) {
        const blob = await (await fetch(posterUrl)).blob()
        const file = new File([blob], "sns-age.png", { type: "image/png" })
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], text: payload, url: pageUrl() })
          return
        }
      }
      await navigator.share({ text: payload, url: pageUrl() })
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return
      setCopyState("fail")
    }
  }

  function submitAge(event: FormEvent) {
    event.preventDefault()
    const age = Number(actual)
    if (!Number.isInteger(age) || age < 8 || age > 90) {
      setFormError(copy.result.formError)
      return
    }
    saveShift(summary.birth, age)
    setFormError(null)
    setFeedback(ageDiffText(copy, summary.age, age))
  }

  return (
    <main className="result">
      <section className="result-copy">
        <button type="button" className="btn btn-ghost btn-back" onClick={onBack}>
          {copy.quiz.back}
        </button>
        <p className="kicker">{copy.result.kicker}</p>
        <h1 className="age-num">
          {summary.age}
          <span className="age-unit">{copy.result.unit}</span>
        </h1>
        <p className="range">{rangeText(copy, summary)}</p>
        <p className="persona">{persona.title}</p>
        <p className="lede tight">{persona.line}</p>
        {signatureName && <p className="signature">{fill(copy.result.signature, { name: signatureName })}</p>}
        <p className="fine">
          {spreadText(copy, summary, picks.length)} {copy.result.wiggle}
        </p>
        {calibrated && <p className="fine">{copy.result.calibrated}</p>}
        {lang !== "ko" && <p className="fine korea-note">{copy.result.koreaNote}</p>}

        <h2 className="section-title">{copy.result.picks}</h2>
        {picks.length === 0 ? (
          <p className="empty-picks">{copy.result.empty}</p>
        ) : (
          <ul className="collage">
            {picks.map((item) => (
              <li key={item.id} className="mini">
                <span className="mini-icon" style={{ background: item.color, color: item.ink }}>
                  <Glyph name={item.icon} />
                </span>
                <span>{serviceLabel(copy, item.id).name}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="real-age">
          <h2 className="section-title">{copy.result.actualTitle}</h2>
          {feedback ? (
            <>
              <p className="lede tight">{feedback}</p>
              <p className="fine">{copy.result.actualSaved}</p>
            </>
          ) : (
            <form onSubmit={submitAge}>
              <p className="fine">{copy.result.actualHint}</p>
              <div className="age-form">
                <label className="sr-only" htmlFor="real-age">
                  {copy.result.actualLabel}
                </label>
                <input
                  id="real-age"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder={copy.result.placeholder}
                  value={actual}
                  onChange={(event) => setActual(event.target.value.replace(/[^\d]/g, "").slice(0, 2))}
                />
                <button type="submit" className="btn btn-ink">
                  {copy.result.apply}
                </button>
              </div>
              {formError && <p className="form-error">{formError}</p>}
            </form>
          )}
        </div>
      </section>

      <aside className="share-col">
        <h2 className="section-title">{copy.result.shareTitle}</h2>
        {posterUrl ? (
          <img className="poster" src={posterUrl} alt={fill(copy.result.posterAlt, { age: summary.age, title: persona.title })} />
        ) : (
          <div className="poster-skel">{posterError ? copy.result.drawFail : copy.result.drawing}</div>
        )}
        <div className="share-actions">
          <button type="button" className="btn btn-wide" onClick={shareOnX}>
            {copy.result.shareX}
          </button>
          <div className="share-row">
            <button type="button" className="btn btn-ghost" onClick={copyLink}>
              {copy.result.copy}
            </button>
            <button type="button" className="btn btn-ink" onClick={download} disabled={!posterUrl}>
              {copy.result.save}
            </button>
          </div>
          {canNativeShare && (
            <button type="button" className="btn btn-ghost btn-wide" onClick={nativeShare}>
              {copy.result.shareMore}
            </button>
          )}
          <p className="fine" role="status">
            {copyState === "done" && copy.result.copied}
            {copyState === "fail" && copy.result.copyFail}
            {copyState === "idle" && copy.hashtag}
          </p>
        </div>
        <button type="button" className="text-again" onClick={onAgain}>
          {copy.result.again}
        </button>
      </aside>
    </main>
  )
}

function rangeText(copy: Copy, summary: Summary): string {
  const age =
    summary.ageYoung === summary.ageOld
      ? fill(copy.range.age, { age: summary.ageYoung })
      : fill(copy.range.ages, { young: summary.ageYoung, old: summary.ageOld })
  const year =
    summary.low === summary.high
      ? fill(copy.range.year, { year: summary.low })
      : fill(copy.range.years, { low: summary.low, high: summary.high })
  return `${age} · ${year}`
}

function spreadText(copy: Copy, summary: Summary, pickedCount: number): string {
  const spread = summary.high - summary.low
  if (pickedCount < 3) return copy.spread.few
  if (spread <= 4) return copy.spread.tight
  if (spread <= 8) return copy.spread.near
  return copy.spread.wide
}

function ageDiffText(copy: Copy, estimatedAge: number, actualAge: number): string {
  const delta = estimatedAge - actualAge
  const gap = Math.abs(delta)
  if (delta === 0) return copy.ageDiff.exact
  if (gap === 1) return copy.ageDiff.one
  if (gap <= 3) return fill(copy.ageDiff.close, { gap })
  if (delta > 0) return fill(copy.ageDiff.older, { gap })
  return fill(copy.ageDiff.younger, { gap })
}
