#!/usr/bin/env python3
"""コラム一覧のアイキャッチ（1200×630px）を、全記事同じ型で作る。

使い方（Mac。ヒラギノ角ゴシックと Pillow が必要）:
  python3 scripts/generate_column_eyecatch.py            # 全記事
  python3 scripts/generate_column_eyecatch.py <slug> ... # 指定した記事だけ

改行位置は scripts/column_eyecatch_titles.json に書く（label / main / sub）。
文字はタイトルと一致している必要がある（【】｜と空白の違いは無視）。
出力先: public/images/column/<slug>.png
"""
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/images/column"
TITLES = json.loads((ROOT / "scripts/column_eyecatch_titles.json").read_text(encoding="utf-8"))
FONT_DIR = Path("/System/Library/Fonts")

W, H = 1200, 630
FRAME = "#E8E3DF"
PANEL = "#FAF9F7"
INK = "#242220"
SOFT = "#59534E"
ACCENT = "#9B8179"
ACCENT_DEEP = "#725C54"
TEXT_WIDTH = 1040


def font(weight, size):
    return ImageFont.truetype(str(FONT_DIR / f"ヒラギノ角ゴシック W{weight}.ttc"), size)


def fit(lines, weight, largest, smallest):
    """一番長い行が横幅に収まる最大の文字サイズを返す。"""
    for size in range(largest, smallest - 1, -2):
        f = font(weight, size)
        if all(f.getlength(line) <= TEXT_WIDTH for line in lines):
            return size
    raise SystemExit(f"文字が横幅に収まりません。改行を増やしてください: {lines}")


def title_of(path):
    head = path.read_text(encoding="utf-8").split("---")[1]
    value = re.search(r"^title:\s*(.+)$", head, re.M).group(1).strip()
    return value.strip("\"'")


def normalize(text):
    return re.sub(r"[\s｜【】]", "", text)


def render(slug, title):
    spec = TITLES.get(slug)
    if spec is None:
        raise SystemExit(f"{slug}: scripts/column_eyecatch_titles.json に改行位置を追加してください（タイトル: {title}）")
    label, main, sub = spec.get("label", ""), spec["main"], spec.get("sub", [])
    shown = normalize(label + "".join(main) + "".join(sub))
    if shown != normalize(title):
        raise SystemExit(f"{slug}: アイキャッチの文字がタイトルと一致しません\n  タイトル: {title}\n  画像: {shown}")

    img = Image.new("RGB", (W, H), FRAME)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle((32, 32, W - 32, H - 32), radius=28, fill=PANEL)

    # 上: 肩書き（無い記事は COLUMN）
    d.text((W / 2, 94), label or "COLUMN", font=font(6, 30), fill=ACCENT_DEEP, anchor="mm")
    # 下: サイト名
    d.text((W / 2, H - 82), "yun.skincare_", font=font(4, 28), fill=ACCENT, anchor="mm")

    main_size = fit(main, 7, 104 if len(main) < 3 else 82, 52)
    sub_size = fit(sub, 5, 46, 32) if sub else 0
    gap = 52 if sub else 0
    while True:  # 縦に収まるまで大きい文字から少しずつ縮める
        main_step = round(main_size * 1.28)
        sub_step = round(sub_size * 1.45)
        total = main_step * len(main) + gap + sub_step * len(sub)
        if total <= 384:
            break
        main_size -= 2
        if main_size < 52:
            raise SystemExit(f"{slug}: 行数が多く縦に収まりません")

    y = 136 + (390 - total) / 2
    for line in main:
        d.text((W / 2, y + main_step / 2), line, font=font(7, main_size), fill=INK, anchor="mm")
        y += main_step
    if sub:
        d.rounded_rectangle((W / 2 - 36, y + gap / 2 - 3, W / 2 + 36, y + gap / 2 + 3), radius=3, fill=ACCENT)
        y += gap
        for line in sub:
            d.text((W / 2, y + sub_step / 2), line, font=font(5, sub_size), fill=SOFT, anchor="mm")
            y += sub_step

    OUT.mkdir(parents=True, exist_ok=True)
    img.save(OUT / f"{slug}.png", optimize=True)


def main():
    slugs = sys.argv[1:] or sorted(p.stem for p in (ROOT / "content/column").glob("*.md"))
    for slug in slugs:
        render(slug, title_of(ROOT / f"content/column/{slug}.md"))
    print(f"{len(slugs)}件を作成: {OUT}")


if __name__ == "__main__":
    main()
