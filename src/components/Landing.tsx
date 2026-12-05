import Mascot from "./Mascot.tsx"

type Props = { onStart: () => void }

const STEPS = [
  "한 장에 메신저가 9개. 써본 것만 골라요.",
  "안 써봤으면 비워 두고 다음. 모르겠으면 건너뛰어요.",
  "열 장이 끝나면 메신저 나이와 공유 카드가 나와요.",
]

export default function Landing({ onStart }: Props) {
  return (
    <main className="hero">
      <div className="hero-copy">
        <p className="kicker">가입 없이 · 약 2분 · 10장</p>
        <h1 className="display hero-title">
          써본 메신저로
          <br />
          나이 맞춰드립니다
        </h1>
        <p className="lede">
          천리안 채팅, 버디버디, 싸이월드, 카카오톡, 디스코드. 살아온 연대마다 메신저가 달랐어요.
          써본 것만 눌러 주세요.
        </p>
        <button type="button" className="btn btn-wide" onClick={onStart}>
          시작하기
        </button>
      </div>
      <div className="mascot-wrap">
        <Mascot />
      </div>
      <div className="hero-more">
        <ol className="steps">
          {STEPS.map((step, index) => (
            <li className="step" key={step}>
              <b>{index + 1}</b>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="fine">
          재미로 하는 테스트예요. 고른 답은 서버로 보내지 않고, 나이 계산은 이 브라우저 안에서만 해요.
          실제 나이를 적으면 다음 추측에만, 이 기기에만 살짝 반영돼요.
        </p>
      </div>
    </main>
  )
}
