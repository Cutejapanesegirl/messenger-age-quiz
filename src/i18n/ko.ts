import { MESSENGERS } from "../data/messengers.ts"
import { SERVICE_IDS, type ServiceId, type ServiceLabel } from "./ids.ts"
import type { Copy } from "./types.ts"

function koreanServices(): Record<ServiceId, ServiceLabel> {
  const byId = new Map(MESSENGERS.map((item) => [item.id, item]))
  const services = {} as Record<ServiceId, ServiceLabel>
  for (const id of SERVICE_IDS) {
    const item = byId.get(id)
    if (!item) throw new Error(`missing Korean service ${id}`)
    services[id] = { name: item.name, mark: item.mark }
  }
  return services
}

const ko: Copy = {
  htmlLang: "ko",
  ogLocale: "ko_KR",
  metaTitle: "써본 SNS로 나이 맞춰드립니다",
  metaDescription:
    "천리안부터 싸이월드, 인스타그램까지. 써본 SNS만 골라 누르면 SNS 나이를 맞춰 드려요. 가입 없이 약 2분, 재미로 하는 테스트.",
  langLabel: "언어",
  groups: {
    pc: "PC통신",
    early: "초기 포털",
    teen: "10대 채팅",
    community: "커뮤니티",
    nate: "싸이월드 시대",
    kakao: "카카오·라인",
    global: "글로벌 SNS",
    youth: "10대·놀이",
    live: "방송·팬",
    life: "생활 소셜",
  },
  landing: {
    kicker: "가입 없이 · 약 2분 · 10장",
    title1: "써본 SNS로",
    title2: "나이 맞춰드립니다",
    lede: "천리안, 버디버디, 싸이월드, 카카오톡, 인스타그램. 살아온 연대마다 SNS가 달랐어요. 써본 것만 눌러 주세요.",
    start: "시작하기",
    steps: [
      "한 장에 SNS가 9개. 써본 것만 골라요.",
      "안 써봤으면 비워 두고 다음. 모르겠으면 건너뛰어요.",
      "열 장이 끝나면 SNS 나이와 공유 카드가 나와요.",
    ],
    fine: "재미로 하는 테스트예요. 고른 답은 서버로 보내지 않고, 나이 계산은 이 브라우저 안에서만 해요. 실제 나이를 적으면 다음 추측에만, 이 기기에만 살짝 반영돼요.",
  },
  quiz: {
    progress: "10장 중 {step}장",
    title: "써본 것만 눌러 주세요",
    hint: "안 써봤으면 비워 두고 다음. 이름이 가물가물하면 건너뛰기.",
    picked: "{n}개 골랐어요",
    none: "아직 고른 게 없어요",
    back: "← 이전",
    skip: "건너뛰기",
    next: "다음",
    result: "결과 보기",
  },
  result: {
    kicker: "SNS 나이",
    unit: "세",
    signature: "가장 티 나는 픽 · {name}",
    wiggle: "생일 전후면 한 살 달라질 수 있어요.",
    calibrated: "이 기기에 남겨 둔 보정이 조금 섞여 있어요.",
    picks: "눌러본 SNS",
    empty: "고른 SNS가 없어요. 비밀 요원이시군요.",
    actualTitle: "실제 만 나이",
    actualSaved: "이번 숫자는 그대로 두고, 다음 판에만 이 기기에 반영해요. 서버로는 안 보내요.",
    actualHint: "알려 주면 다음 추측만 조금 영리해져요. 이 폰 안에만 남아요.",
    actualLabel: "실제 만 나이",
    placeholder: "예: 27",
    apply: "반영",
    formError: "만 나이로 8부터 90 사이를 적어 주세요.",
    shareTitle: "공유 카드",
    posterAlt: "SNS 나이 {age}세, {title}",
    shareX: "X에 공유",
    copy: "링크 복사",
    save: "이미지 저장",
    shareMore: "다른 앱에 공유",
    copied: "복사했어요. 붙여 넣으면 글과 주소, 해시태그가 같이 가요.",
    copyFail: "복사가 막혀 있어요. 주소창을 직접 복사해 주세요.",
    again: "다시 맞히기",
    drawing: "카드 그리는 중…",
    drawFail: "카드를 그리지 못했어요.",
    koreaNote: "",
  },
  persona: {
    p12: { title: "숏폼 원어민", line: "틱톡이 모국어. 카카오톡은 가족이 깔아 준 창이에요." },
    p15: { title: "릴스 우체부", line: "답장은 틱톡과 인스타그램으로. 제페토가 방과 후 운동장이에요." },
    p18: { title: "서버를 여는 사람", line: "반 단체방보다 디스코드 채널이 먼저인 적이 많아요." },
    p22: { title: "시간표의 주인", line: "에브리타임으로 공강을 찾고, 약속은 인스타그램으로 굳혀요." },
    p26: { title: "노란 창의 원주민", line: "첫 SNS가 카카오톡. 네이트온은 가족사진 속 이야기예요." },
    p30: { title: "페북과 카스 사이", line: "페이스북에 일상을 올리고, 카카오스토리로 친척에게 인사하던 때예요." },
    p34: { title: "한 줄의 사람", line: "미투데이와 트위터에 오늘 기분을 올리던 버릇이 손끝에 남았어요." },
    p38: { title: "도토리 백만장자", line: "미니홈피 파도타기가 저녁 일과. BGM이 나와야 집에 도착한 기분이었어요." },
    p43: { title: "아바타 옷장", line: "세이클럽 옷이 패션이고, 버디버디 알림음이 아직 귓가에 있어요." },
    p49: { title: "초록 창의 사람", line: "MSN 창이 켜져 있어야 방에 사람이 있던 시절의 사람이에요." },
    p58: { title: "동호회 고인물", line: "하이텔·나우누리. 모뎀 소리 다음에 사람이 모이던 때예요." },
    p200: { title: "PC통신의 시인", line: "천리안과 하이텔. 전화요금 고지서가 곧 외출 기록이던 때예요." },
  },
  range: { age: "만 {age}세", ages: "만 {young}–{old}세", year: "{year}년생", years: "{low}–{high}년생" },
  spread: {
    few: "고른 SNS가 적어서, 범위가 넓게 남았어요.",
    tight: "꽤 또렷한 편이에요.",
    near: "이 연도대 근처로 보여요.",
    wide: "폭이 아직 넓어요. 옛 앱과 요즘 앱이 함께 섞여 있어요.",
  },
  ageDiff: {
    exact: "정확히 맞혔어요. SNS가 주민등록증을 대신하네요.",
    one: "한 살 차이예요. 생일 전후만 비껴갔어요.",
    close: "{gap}살 차이. 거의 맞힌 셈이에요.",
    older: "SNS 나이가 {gap}살 더 많아요. 옛 서비스를 또렷이 기억하는 편이에요.",
    younger: "SNS 나이가 {gap}살 더 어려요. 새 서비스를 빨리 집어드는 편이에요.",
  },
  poster: {
    line1: "써본 SNS로",
    line2: "나이 맞춰드립니다",
    ageLabel: "SNS 나이",
    unit: "세",
    around: "{year}년생 전후",
    span: "{low}–{high}년생",
    picks: "눌러본 SNS",
    emptyTitle: "눌러 둔 SNS",
    emptyLine: "비밀 요원이에요. 아무것도 안 골랐어요.",
    extra: "외 {n}개",
    hashtag: "#SNS로나이맞히기",
    footer: "재미로 하는 테스트 · 답은 이 기기에만 있어요",
  },
  shareWith: "내 SNS 나이는 {age}세! 「{title}」 · {name}",
  sharePlain: "내 SNS 나이는 {age}세! 「{title}」",
  hashtag: "#SNS로나이맞히기",
  services: koreanServices(),
}

export default ko
