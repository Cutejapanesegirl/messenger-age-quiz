export type PosterPick = {
  name: string
  mark: string
  color: string
  ink: string
}

export type PosterInput = {
  age: number
  low: number
  high: number
  title: string
  line: string
  picks: PosterPick[]
}

const W = 1080
const INK = "#241C15"
const CREAM = "#FFF6EA"
const CORAL = "#FF5D3A"
const MUTED = "#6B5A4E"

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = []
  let line = ""
  for (const ch of text) {
    const next = line + ch
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line)
      line = ch.trim() === "" ? "" : ch
    } else {
      line = next
    }
  }
  if (line) lines.push(line)
  return lines
}

function drawMascot(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 120, size / 120)
  roundRect(ctx, 8, 18, 104, 78, 36)
  ctx.fillStyle = CORAL
  ctx.fill()
  ctx.beginPath()
  ctx.moveTo(28, 90)
  ctx.lineTo(18, 114)
  ctx.lineTo(52, 92)
  ctx.fill()
  roundRect(ctx, 22, 30, 76, 52, 26)
  ctx.fillStyle = CREAM
  ctx.fill()
  ctx.fillStyle = INK
  ctx.beginPath()
  ctx.arc(46, 54, 5, 0, Math.PI * 2)
  ctx.arc(74, 54, 5, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = INK
  ctx.lineWidth = 3
  ctx.lineCap = "round"
  ctx.beginPath()
  ctx.arc(60, 62, 12, 0.2, Math.PI - 0.2)
  ctx.stroke()
  ctx.restore()
}

export async function renderPoster(input: PosterInput): Promise<string> {
  await document.fonts.load('400 180px "Jua"')
  await document.fonts.load('700 32px "IBM Plex Sans KR"')
  await document.fonts.ready

  const shown = input.picks.slice(0, 12)
  const extra = input.picks.length - shown.length
  const measure = document.createElement("canvas").getContext("2d")
  if (!measure) throw new Error("canvas unavailable")
  measure.font = '400 32px "IBM Plex Sans KR"'
  const desc = wrapText(measure, input.line, 880).slice(0, 3)
  const rows = shown.length === 0 ? 0 : Math.ceil(shown.length / 4)
  const gridTop = 790 + desc.length * 46
  const gridBottom = shown.length === 0 ? gridTop + 110 : gridTop + rows * 220 + (extra > 0 ? 48 : 0)
  const footerY = gridBottom + 36
  const H = footerY + 140

  const canvas = document.createElement("canvas")
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("canvas unavailable")

  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, W, H)

  const blobs: [number, number, number, string][] = [
    [980, 40, 180, "rgba(255,93,58,0.16)"],
    [40, 220, 120, "rgba(122,92,255,0.12)"],
    [1000, H - 80, 160, "rgba(47,203,154,0.16)"],
  ]
  for (const [bx, by, br, color] of blobs) {
    ctx.beginPath()
    ctx.fillStyle = color
    ctx.arc(bx, by, br, 0, Math.PI * 2)
    ctx.fill()
  }

  const swatches = ["#FF5D3A", "#FFC53D", "#7A5CFF", "#FF6FA5", "#1AA6A6", "#3A6BFF", "#2FCB9A", "#241C15"]
  swatches.forEach((color, i) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(64 + i * 28, 48, 8, 0, Math.PI * 2)
    ctx.fill()
  })

  drawMascot(ctx, 64, 78, 132)
  ctx.fillStyle = INK
  ctx.textAlign = "left"
  ctx.textBaseline = "middle"
  ctx.font = '400 42px "Jua"'
  ctx.fillText("써본 메신저로", 220, 130)
  ctx.fillText("나이 맞춰드립니다", 220, 182)

  ctx.textAlign = "center"
  ctx.fillStyle = CORAL
  ctx.font = '700 28px "IBM Plex Sans KR"'
  ctx.fillText("메신저 나이", W / 2, 300)

  const num = String(input.age)
  ctx.font = '400 188px "Jua"'
  const numW = ctx.measureText(num).width
  ctx.font = '400 78px "Jua"'
  const unitW = ctx.measureText("세").width
  const startX = (W - (numW + 16 + unitW)) / 2
  ctx.textAlign = "left"
  ctx.textBaseline = "alphabetic"
  ctx.fillStyle = INK
  ctx.font = '400 188px "Jua"'
  ctx.fillText(num, startX, 500)
  ctx.font = '400 78px "Jua"'
  ctx.fillText("세", startX + numW + 16, 500)

  const yearText = input.low === input.high ? `${input.low}년생 전후` : `${input.low}–${input.high}년생`
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillStyle = MUTED
  ctx.font = '700 32px "IBM Plex Sans KR"'
  ctx.fillText(yearText, W / 2, 560)

  ctx.font = '400 46px "Jua"'
  const titleW = ctx.measureText(input.title).width
  const pillW = Math.min(920, titleW + 80)
  const pillX = (W - pillW) / 2
  roundRect(ctx, pillX, 600, pillW, 78, 39)
  ctx.fillStyle = INK
  ctx.fill()
  ctx.fillStyle = CREAM
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.fillText(input.title, W / 2, 640)

  ctx.fillStyle = INK
  ctx.font = '400 32px "IBM Plex Sans KR"'
  desc.forEach((line, i) => {
    ctx.fillText(line, W / 2, 730 + i * 46)
  })

  let y = gridTop - 36
  ctx.font = '700 26px "IBM Plex Sans KR"'
  ctx.fillStyle = MUTED
  ctx.fillText(shown.length === 0 ? "눌러 둔 메신저" : "눌러본 메신저", W / 2, y)
  y = gridTop

  if (shown.length === 0) {
    ctx.font = '400 34px "Jua"'
    ctx.fillStyle = INK
    ctx.fillText("비밀 요원이에요. 아무것도 안 골랐어요.", W / 2, y + 36)
    y += 100
  } else {
    const cols = 4
    const cellW = 220
    const gridW = cols * cellW
    const originX = (W - gridW) / 2
    shown.forEach((pick, i) => {
      const col = i % cols
      const row = Math.floor(i / cols)
      const cx = originX + col * cellW + cellW / 2
      const cy = y + row * 220
      roundRect(ctx, cx - 62, cy, 124, 124, 36)
      ctx.fillStyle = pick.color
      ctx.fill()
      ctx.fillStyle = pick.ink
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      let markSize = 36
      ctx.font = `400 ${markSize}px "Jua"`
      while (markSize > 22 && ctx.measureText(pick.mark).width > 104) {
        markSize -= 2
        ctx.font = `400 ${markSize}px "Jua"`
      }
      ctx.fillText(pick.mark, cx, cy + 62)
      ctx.fillStyle = INK
      ctx.font = '700 24px "IBM Plex Sans KR"'
      const name = pick.name.length > 8 ? `${pick.name.slice(0, 7)}…` : pick.name
      ctx.fillText(name, cx, cy + 156)
    })
    y += rows * 220
  }

  if (extra > 0) {
    ctx.fillStyle = MUTED
    ctx.font = '700 26px "IBM Plex Sans KR"'
    ctx.textAlign = "center"
    ctx.fillText(`외 ${extra}개`, W / 2, y + 10)
    y += 48
  }

  roundRect(ctx, 56, footerY, W - 112, 100, 28)
  ctx.fillStyle = INK
  ctx.fill()
  ctx.fillStyle = CREAM
  ctx.textAlign = "center"
  ctx.textBaseline = "middle"
  ctx.font = '400 36px "Jua"'
  ctx.fillText("#메신저로나이맞히기", W / 2, footerY + 38)
  ctx.font = '400 22px "IBM Plex Sans KR"'
  ctx.fillText("재미로 하는 테스트 · 답은 이 기기에만 있어요", W / 2, footerY + 74)

  return canvas.toDataURL("image/png")
}

export function shareText(age: number, title: string, signature: string | null): string {
  if (signature) return `내 메신저 나이는 ${age}세! 「${title}」 · ${signature}`
  return `내 메신저 나이는 ${age}세! 「${title}」`
}

export const HASHTAG = "#메신저로나이맞히기"

const DEFAULT_SITE_URL = "https://cutejapanesegirl.github.io/messenger-age-quiz"

export const SITE_URL = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, "")

export function pageUrl(): string {
  return `${SITE_URL}/`
}
