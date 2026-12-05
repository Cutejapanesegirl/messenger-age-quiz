import { useEffect, useMemo, useState, type FormEvent } from "react"
import { BY_ID } from "../data/messengers.ts"
import {
  ageDiffCopy,
  personaFor,
  rangeLabel,
  saveShift,
  signatureItem,
  spreadCopy,
  type Summary,
} from "../lib/model.ts"
import { HASHTAG, pageUrl, renderPoster, shareText } from "../lib/poster.ts"
import Glyph from "./Glyph.tsx"

type Props = {
  summary: Summary
  pickedIds: string[]
  calibrated: boolean
  onAgain: () => void
  onBack: () => void
}

export default function Result({ summary, pickedIds, calibrated, onAgain, onBack }: Props) {
  const persona = personaFor(summary.age)
  const signature = signatureItem(pickedIds, summary.birth)
  const picks = useMemo(
    () => pickedIds.map((id) => BY_ID.get(id)).filter((item) => item !== undefined),
    [pickedIds],
  )
  const text = shareText(summary.age, persona.title, signature?.name ?? null)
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
      picks: picks.map((item) => ({
        name: item.name,
        mark: item.mark,
        color: item.color,
        ink: item.ink,
      })),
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
  }, [summary, persona.title, persona.line, picks])

  function shareOnX() {
    const intent = new URL("https://x.com/intent/tweet")
    intent.searchParams.set("text", `${text}\n${HASHTAG}`)
    intent.searchParams.set("url", pageUrl())
    window.open(intent.toString(), "_blank", "noopener,noreferrer")
  }

  async function copyLink() {
    const payload = `${text}\n${pageUrl()}\n${HASHTAG}`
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
    const payload = `${text}\n${HASHTAG}`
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
      setFormError("만 나이로 8부터 90 사이를 적어 주세요.")
      return
    }
    saveShift(summary.birth, age)
    setFormError(null)
    setFeedback(ageDiffCopy(summary.age, age))
  }

  return (
    <main className="result">
      <section className="result-copy">
        <button type="button" className="btn btn-ghost btn-back" onClick={onBack}>
          ← 이전
        </button>
        <p className="kicker">SNS 나이</p>
        <h1 className="age-num">
          {summary.age}
          <span className="age-unit">세</span>
        </h1>
        <p className="range">{rangeLabel(summary)}</p>
        <p className="persona">{persona.title}</p>
        <p className="lede tight">{persona.line}</p>
        {signature && <p className="signature">가장 티 나는 픽 · {signature.name}</p>}
        <p className="fine">{spreadCopy(summary, picks.length)} 생일 전후면 한 살 달라질 수 있어요.</p>
        {calibrated && <p className="fine">이 기기에 남겨 둔 보정이 조금 섞여 있어요.</p>}

        <h2 className="section-title">눌러본 SNS</h2>
        {picks.length === 0 ? (
          <p className="empty-picks">고른 SNS가 없어요. 비밀 요원이시군요.</p>
        ) : (
          <ul className="collage">
            {picks.map((item) => (
              <li key={item.id} className="mini">
                <span className="mini-icon" style={{ background: item.color, color: item.ink }}>
                  <Glyph name={item.icon} />
                </span>
                <span>{item.name}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="real-age">
          <h2 className="section-title">실제 만 나이</h2>
          {feedback ? (
            <>
              <p className="lede tight">{feedback}</p>
              <p className="fine">이번 숫자는 그대로 두고, 다음 판에만 이 기기에 반영해요. 서버로는 안 보내요.</p>
            </>
          ) : (
            <form onSubmit={submitAge}>
              <p className="fine">알려 주면 다음 추측만 조금 영리해져요. 이 폰 안에만 남아요.</p>
              <div className="age-form">
                <label className="sr-only" htmlFor="real-age">
                  실제 만 나이
                </label>
                <input
                  id="real-age"
                  inputMode="numeric"
                  autoComplete="off"
                  placeholder="예: 27"
                  value={actual}
                  onChange={(event) => setActual(event.target.value.replace(/[^\d]/g, "").slice(0, 2))}
                />
                <button type="submit" className="btn btn-ink">
                  반영
                </button>
              </div>
              {formError && <p className="form-error">{formError}</p>}
            </form>
          )}
        </div>
      </section>

      <aside className="share-col">
        <h2 className="section-title">공유 카드</h2>
        {posterUrl ? (
          <img className="poster" src={posterUrl} alt={`SNS 나이 ${summary.age}세, ${persona.title}`} />
        ) : (
          <div className="poster-skel">{posterError ? "카드를 그리지 못했어요." : "카드 그리는 중…"}</div>
        )}
        <div className="share-actions">
          <button type="button" className="btn btn-wide" onClick={shareOnX}>
            X에 공유
          </button>
          <div className="share-row">
            <button type="button" className="btn btn-ghost" onClick={copyLink}>
              링크 복사
            </button>
            <button type="button" className="btn btn-ink" onClick={download} disabled={!posterUrl}>
              이미지 저장
            </button>
          </div>
          {canNativeShare && (
            <button type="button" className="btn btn-ghost btn-wide" onClick={nativeShare}>
              다른 앱에 공유
            </button>
          )}
          <p className="fine" role="status">
            {copyState === "done" && "복사했어요. 붙여 넣으면 글과 주소, 해시태그가 같이 가요."}
            {copyState === "fail" && "복사가 막혀 있어요. 주소창을 직접 복사해 주세요."}
            {copyState === "idle" && HASHTAG}
          </p>
        </div>
        <button type="button" className="text-again" onClick={onAgain}>
          다시 맞히기
        </button>
      </aside>
    </main>
  )
}
