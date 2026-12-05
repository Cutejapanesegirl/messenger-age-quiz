"""Draw the social preview and apple touch icon. Needs Pillow and a Jua TTF."""

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
FONT_KR = Path("/tmp/jua-kr.ttf")
FONT_LAT = Path("/tmp/jua-lat.ttf")
INK = (36, 28, 21)
CREAM = (255, 246, 234)
CORAL = (255, 93, 58)
TILES = [
    ((255, 197, 61), INK, "카톡"),
    ((122, 92, 255), (255, 250, 244), "제페"),
    ((255, 93, 58), (255, 250, 244), "네온"),
    ((226, 59, 120), (255, 250, 244), "인스타"),
    ((58, 107, 255), (255, 250, 244), "싸이"),
    ((26, 166, 166), (255, 250, 244), "디스"),
]


def font(size: int, latin: bool = False) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONT_LAT if latin else FONT_KR), size)


def draw_mixed(draw: ImageDraw.ImageDraw, xy, text: str, size: int, fill) -> None:
    x, y = xy
    for ch in text:
        face = font(size, latin=ord(ch) < 256)
        draw.text((x, y), ch, font=face, fill=fill)
        box = draw.textbbox((0, 0), ch, font=face)
        x += box[2] - box[0]


def rounded(draw: ImageDraw.ImageDraw, box, r, fill):
    draw.rounded_rectangle(box, radius=r, fill=fill)


def mascot(draw: ImageDraw.ImageDraw, x: int, y: int, s: int) -> None:
    rounded(draw, (x, y + s * 0.12, x + s, y + s * 0.78), int(s * 0.28), CORAL)
    draw.polygon([(x + s * 0.18, y + s * 0.7), (x + s * 0.08, y + s * 0.98), (x + s * 0.42, y + s * 0.74)], fill=CORAL)
    rounded(draw, (x + s * 0.14, y + s * 0.24, x + s * 0.86, y + s * 0.66), int(s * 0.18), CREAM)
    eye = int(s * 0.045)
    for cx in (x + s * 0.38, x + s * 0.64):
        draw.ellipse((cx - eye, y + s * 0.4 - eye, cx + eye, y + s * 0.4 + eye), fill=INK)
    draw.arc(
        (x + s * 0.36, y + s * 0.42, x + s * 0.66, y + s * 0.62),
        20,
        160,
        fill=INK,
        width=max(3, s // 28),
    )


def main() -> None:
    image = Image.new("RGB", (1200, 630), CREAM)
    draw = ImageDraw.Draw(image)
    draw.ellipse((980, -80, 1320, 260), fill=(255, 210, 196))
    draw.ellipse((-120, 420, 220, 760), fill=(210, 236, 255))
    draw.ellipse((860, 430, 1180, 750), fill=(214, 245, 232))
    mascot(draw, 78, 150, 280)
    draw_mixed(draw, (420, 150), "써본 메신저로", 78, INK)
    draw_mixed(draw, (420, 250), "나이 맞춰드립니다", 78, INK)
    draw_mixed(draw, (420, 370), "써본 것만 누르면 나이가 나와요", 34, (90, 74, 64))
    draw_mixed(draw, (420, 418), "가입 없이 · 약 2분", 34, CORAL)
    for i, (bg, fg, mark) in enumerate(TILES):
        x = 420 + (i % 6) * 112
        y = 490
        rounded(draw, (x, y, x + 96, y + 96), 28, bg)
        label = font(28, latin=any(ord(ch) < 256 for ch in mark))
        box = draw.textbbox((0, 0), mark, font=label)
        tw, th = box[2] - box[0], box[3] - box[1]
        draw.text((x + (96 - tw) / 2, y + (96 - th) / 2 - 4), mark, font=label, fill=fg)
    image.save(ROOT / "public" / "og.png", "PNG")

    icon = Image.new("RGB", (180, 180), CORAL)
    idraw = ImageDraw.Draw(icon)
    mascot(idraw, 22, 18, 136)
    icon.save(ROOT / "public" / "apple-touch-icon.png", "PNG")
    print("wrote og.png and apple-touch-icon.png")


if __name__ == "__main__":
    main()
