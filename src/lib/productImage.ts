import type { Product } from "@/types/product";

// 表示してよい商品画像は2種類だけ（2026-11-30 の運用変更）。
// 1. Yun の撮影写真：public/images に「IMG_番号」のファイル名で置く
// 2. メーカー公式の画像：public/images/products/ に置く（取得元は docs/product-image-sources.md）
// image_url（ショップ等の外部画像）と、上の2つ以外のファイルは表示しない。
// フリー素材の人物写真・イメージ写真は使わない。
const ALLOWED_IMAGE = /^(IMG_\d+\.(jpe?g|png)|products\/[\w-]+\.(jpe?g|png|webp))$/i;

/** 表示できる画像があればそのパス、無ければ空文字（呼び出し側はプレースホルダーを出す） */
export function getProductImageSrc(product: Pick<Product, "image_filename">): string {
  const filename = product.image_filename?.trim() ?? "";
  return ALLOWED_IMAGE.test(filename) ? `/images/${filename}` : "";
}

/** 公式画像は白背景の商品カットなので、枠で切り抜かず全体を見せる */
export function isOfficialImage(src: string): boolean {
  return src.startsWith("/images/products/");
}
