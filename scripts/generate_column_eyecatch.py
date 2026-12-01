#!/usr/bin/env python3
"""コラム一覧のアイキャッチ（1200×630px）を、全記事同じ型で作る。

使い方（Mac。ヒラギノ明朝と Pillow が必要）:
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
# 枠と面は、サイトの淡ピンク（#eedcda）をベージュ寄りにくすませた色
FRAME = "#E8D9D2"
PANEL = "#FAF6F2"
INK = "#242220"
SOFT = "#59534E"
ACCENT = "#9B8179"
ACCENT_DEEP = "#725C54"
TEXT_WIDTH = 1040
# 字間（文字サイズに対する割合）
TRACK_LABEL = 0.14
TRACK_MAIN = 0.08
TRACK_SUB = 0.07
TRACK_SITE = 0.08


def font(weight, size):
    """ヒラギノ明朝 ProN。weight は 3 か 6。"""
    for index in range(8):
        f = ImageFont.truetype(str(FONT_DIR / "ヒラギノ明朝 ProN.ttc"), size, index=index)
        if f.getname() == ("Hiragino Mincho ProN", f"W{weight}"):
            return f
    raise SystemExit(f"ヒラギノ明朝 ProN W{weight} が見つかりません")


def width_of(text, f, tracking):
    return f.getlength(text) + f.size * tracking * (len(text) - 1)


def draw_tracked(d, center, y, text, f, fill, tracking):
    """字間を空けて、中央ぞろえで1行を描く。"""
    x = center - width_of(text, f, tracking) / 2
    for i, ch in enumerate(text):
        # 先頭からの幅で位置を決め、文字ごとの丸め誤差を積み上げない
        d.text((x + f.getlength(text[:i]) + f.size * tracking * i, y), ch, font=f, fill=fill, anchor="lm")


def fit(lines, weight, largest, smallest, tracking):
    """一番長い行が横幅に収まる最大の文字サイズを返す。"""
    for size in range(largest, smallest - 1, -2):
        f = font(weight, size)
        if all(width_of(line, f, tracking) <= TEXT_WIDTH for line in lines):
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
    draw_tracked(d, W / 2, 94, label or "COLUMN", font(6, 28), ACCENT_DEEP, TRACK_LABEL)
    # 下: サイト名
    draw_tracked(d, W / 2, H - 82, "yun.skincare_", font(3, 26), ACCENT, TRACK_SITE)

    main_size = fit(main, 6, 86 if len(main) < 3 else 70, 48, TRACK_MAIN)
    sub_size = fit(sub, 3, 40, 30, TRACK_SUB) if sub else 0
    gap = 52 if sub else 0
    while True:  # 縦に収まるまで大きい文字から少しずつ縮める
        main_step = round(main_size * 1.4)
        sub_step = round(sub_size * 1.6)
        total = main_step * len(main) + gap + sub_step * len(sub)
        if total <= 384:
            break
        main_size -= 2
        if main_size < 48:
            raise SystemExit(f"{slug}: 行数が多く縦に収まりません")

    y = 136 + (390 - total) / 2
    for line in main:
        draw_tracked(d, W / 2, y + main_step / 2, line, font(6, main_size), INK, TRACK_MAIN)
        y += main_step
    if sub:
        d.rounded_rectangle((W / 2 - 36, y + gap / 2 - 3, W / 2 + 36, y + gap / 2 + 3), radius=3, fill=ACCENT)
        y += gap
        for line in sub:
            draw_tracked(d, W / 2, y + sub_step / 2, line, font(3, sub_size), SOFT, TRACK_SUB)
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
