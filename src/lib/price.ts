// products.csv の価格は「¥4,950 / 25g」「約¥1,100 / 50g」「¥2,090（税込） / 150mL」のような文字列。
// 表示は実データの文言を変えず、金額だけを大きく見せる。

export function splitPrice(price: string): { approx: string; amount: string; rest: string } {
  const match = price.match(/^(約)?\s*(¥\s*[\d,]+)(.*)$/)
  if (!match) return { approx: '', amount: price, rest: '' }
  return { approx: match[1] ?? '', amount: match[2], rest: match[3].trim() }
}

/** 並び替え・価格帯の判定に使う金額。読み取れない場合は null */
export function priceValue(price: string): number | null {
  const match = price.match(/¥\s*([\d,]+)/)
  if (!match) return null
  const value = Number(match[1].replace(/,/g, ''))
  return Number.isFinite(value) && value > 0 ? value : null
}
