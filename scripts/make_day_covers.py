"""Make "Day N" Instagram reel covers for Handy Van Services.

Copies the format that works for daily build-in-public accounts: the same
cover every day, a big day number and a 3-5 word title. Each day gets two files:

  day-NN-overlay.png  transparent text layer: put it over a frame of the video
                      (CapCut / Instagram "add sticker" / Canva)
  day-NN-preview.png  the same text on the brand blue, for checking the grid

Usage:  python scripts/make_day_covers.py            (writes all days below)
        python scripts/make_day_covers.py --out DIR
"""
from __future__ import annotations

import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920          # reel size (9:16)
GRID_TOP = (H - 1440) // 2  # Instagram crops the grid to 3:4 around the middle

BLUE = (34, 57, 90)
YELLOW = (245, 196, 0)
WHITE = (255, 255, 255)
INK = (31, 36, 41)

# Day, title. Only post a day when the thing in the title really happened.
DAYS = [
    (1, "Me, my dad & a van"),
    (2, "What a removal costs"),
    (3, "Your Marketplace buy, collected"),
    (4, "Flat-pack, built properly"),
    (5, "How we wrap a sofa"),
    (6, "Move + build, one booking"),
    (7, "Dad's carpentry, up close"),
    (8, "Where we cover"),
    (9, "Our first review"),
]

FONT_CANDIDATES = [
    "C:/Windows/Fonts/ariblk.ttf",      # Arial Black
    "C:/Windows/Fonts/impact.ttf",
    "/System/Library/Fonts/Supplemental/Arial Black.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
]


def font(size: int) -> ImageFont.FreeTypeFont:
    for path in FONT_CANDIDATES:
        if Path(path).exists():
            return ImageFont.truetype(path, size)
    raise SystemExit("No bold font found; add one to FONT_CANDIDATES.")


def fit(draw: ImageDraw.ImageDraw, text: str, start: int, max_w: int) -> ImageFont.FreeTypeFont:
    size = start
    while size > 40:
        f = font(size)
        if draw.textlength(text, font=f) <= max_w:
            return f
        size -= 4
    return font(size)


def wrap(draw, text, f, max_w):
    words, lines, line = text.split(), [], ""
    for w in words:
        test = f"{line} {w}".strip()
        if draw.textlength(test, font=f) <= max_w:
            line = test
        else:
            lines.append(line)
            line = w
    lines.append(line)
    return lines


def draw_text_layer(img: Image.Image, day: int, title: str) -> None:
    d = ImageDraw.Draw(img)
    max_w = W - 120
    # Text sits in the lower-middle of the 3:4 grid crop, like the reference covers.
    big = fit(d, f"Day {day}", 260, max_w)
    y = GRID_TOP + 1440 // 2
    d.text((W // 2, y), f"Day {day}", font=big, fill=WHITE, anchor="ms",
           stroke_width=10, stroke_fill=INK)

    small = font(84)
    lines = wrap(d, title, small, max_w)
    y += big.getmetrics()[1] + 40  # clear the descender of the "y" in "Day"
    for line in lines:
        bbox = d.textbbox((W // 2, y), line, font=small, anchor="mt")
        pad = 18
        d.rectangle((bbox[0] - pad, bbox[1] - pad // 2, bbox[2] + pad, bbox[3] + pad), fill=YELLOW)
        d.text((W // 2, y), line, font=small, fill=INK, anchor="mt")
        y = bbox[3] + pad + 22

    tag = font(40)
    d.text((W // 2, GRID_TOP + 1440 - 70), "@handyvanservices", font=tag, fill=WHITE,
           anchor="ms", stroke_width=4, stroke_fill=INK)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default=str(Path(__file__).resolve().parent.parent / "docs" / "instagram-covers"))
    out = Path(ap.parse_args().out)
    out.mkdir(parents=True, exist_ok=True)

    for day, title in DAYS:
        overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        draw_text_layer(overlay, day, title)
        overlay.save(out / f"day-{day:02d}-overlay.png")

        preview = Image.new("RGBA", (W, H), BLUE + (255,))
        preview.alpha_composite(overlay)
        preview.convert("RGB").save(out / f"day-{day:02d}-preview.png")

    print(f"Wrote {len(DAYS) * 2} files to {out}")


if __name__ == "__main__":
    main()
