// 商品一覧の絞り込み条件。値は products.csv の実データに合わせる（データ自体は変えない）。
import type { Product } from '@/types/product'
import { priceValue } from './price'

// ---------- ステップ（カテゴリ）：1つだけ選ぶ ----------
export type StepId = 'all' | 'cleansing' | 'toner' | 'serum' | 'emulsion' | 'cream' | 'eyecream' | 'base'

export const STEPS: { id: StepId; label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'cleansing', label: 'クレンジング・洗顔' },
  { id: 'toner', label: '化粧水' },
  { id: 'serum', label: '美容液' },
  { id: 'emulsion', label: '乳液' },
  { id: 'cream', label: 'クリーム' },
  { id: 'eyecream', label: 'アイクリーム' },
  { id: 'base', label: 'UV・ベースメイク' },
]

const CATEGORY_STEP: Record<string, StepId> = {
  洗顔: 'cleansing', 洗顔料: 'cleansing', クレンジング: 'cleansing',
  化粧水: 'toner',
  美容液: 'serum', 導入美容液: 'serum',
  乳液: 'emulsion', クリーム: 'cream', アイクリーム: 'eyecream',
  日焼け止め: 'base', 化粧下地: 'base', BBクリーム: 'base', CCクリーム: 'base',
}

export function stepOf(product: Pick<Product, 'category' | 'name'>): StepId | null {
  // クレンジングは category が「敏感肌」で登録されているものがあるので、商品名でも判定する
  if (/クレンジング|メイク落とし/.test(product.name)) return 'cleansing'
  return CATEGORY_STEP[product.category] ?? null
}

// ---------- 悩み：複数選べる（どれかに当てはまれば表示）。並びはトップの「迷ったらここから」と対応 ----------
export type ConcernId = 'moisture' | 'pores' | 'sensitive' | 'aging' | 'brightening'

export const CONCERNS: { id: ConcernId; label: string; tags: string[] }[] = [
  { id: 'moisture', label: '乾燥・保湿', tags: ['乾燥', 'セラミド', '保湿', 'バリア機能'] },
  { id: 'pores', label: '毛穴・角栓・ニキビ', tags: ['毛穴', 'ニキビ', 'ナイアシンアミド', '皮脂', '皮脂・テカリ', 'ざらつき', '角質・ザラつき', 'ごわつき', '黒ずみ'] },
  { id: 'sensitive', label: '敏感肌', tags: ['敏感肌', 'ノンケミカル', '無添加', '肌荒れ'] },
  { id: 'aging', label: 'エイジングケア', tags: ['エイジングケア', 'レチノール', 'シワ', 'ハリ', 'たるみ'] },
  { id: 'brightening', label: '美白・くすみ', tags: ['美白', 'くすみ', 'シミ・くすみ', 'ビタミンC', 'シミ'] },
]

// ---------- 価格帯：複数選べる ----------
export type PriceId = 'low' | 'middle' | 'high'

export const PRICE_BANDS: { id: PriceId; label: string; min: number; max: number }[] = [
  { id: 'low', label: '〜2,000円', min: 0, max: 2000 },
  { id: 'middle', label: '2,001〜5,000円', min: 2001, max: 5000 },
  { id: 'high', label: '5,001円〜', min: 5001, max: Infinity },
]

// ---------- 並び替え ----------
export type SortId = 'recommended' | 'price-asc' | 'price-desc'

export const SORTS: { id: SortId; label: string }[] = [
  { id: 'recommended', label: 'おすすめ順' },
  { id: 'price-asc', label: '価格が安い順' },
  { id: 'price-desc', label: '価格が高い順' },
]

// ---------- 条件 ----------
export type Criteria = {
  query: string
  step: StepId
  concerns: ConcernId[]
  prices: PriceId[]
  sort: SortId
}

export const DEFAULT_CRITERIA: Criteria = {
  query: '', step: 'all', concerns: [], prices: [], sort: 'recommended',
}

export function hasActiveFilter(criteria: Criteria): boolean {
  return criteria.query.trim() !== '' || criteria.step !== 'all'
    || criteria.concerns.length > 0 || criteria.prices.length > 0
}

export function filterProducts(products: Product[], criteria: Criteria): Product[] {
  // スペース区切りの AND 検索（全角スペースも区切りになる）。
  // 検索対象: 商品名 / ブランド / カテゴリ / 悩みタグ / 主要成分 / 商品説明
  const keywords = criteria.query.toLowerCase().split(/\s+/).filter(Boolean)
  const concernTags = CONCERNS.filter((c) => criteria.concerns.includes(c.id)).flatMap((c) => c.tags)
  const bands = PRICE_BANDS.filter((band) => criteria.prices.includes(band.id))

  const result = products.filter((product) => {
    if (criteria.step !== 'all' && stepOf(product) !== criteria.step) return false
    if (criteria.concerns.length > 0 && !product.tags.some((tag) => concernTags.includes(tag))) return false
    if (bands.length > 0) {
      const value = priceValue(product.price)
      if (value === null || !bands.some((band) => value >= band.min && value <= band.max)) return false
    }
    if (keywords.length > 0) {
      const target = [
        product.name, product.brand, product.category, ...product.tags,
        ...(product.key_ingredients || []), product.review,
      ].join(' ').toLowerCase()
      if (!keywords.every((keyword) => target.includes(keyword))) return false
    }
    return true
  })

  if (criteria.sort === 'recommended') return result
  const direction = criteria.sort === 'price-asc' ? 1 : -1
  return [...result].sort((a, b) => {
    const priceA = priceValue(a.price)
    const priceB = priceValue(b.price)
    if (priceA === null || priceB === null) return priceA === null ? (priceB === null ? 0 : 1) : -1
    return (priceA - priceB) * direction
  })
}

// ---------- ?cat= のリンク（トップの悩み別カード・敏感肌の結果ページ・過去に共有されたURL） ----------
const LEGACY_CAT: Record<string, Partial<Criteria>> = {
  all: {},
  cleansing: { step: 'cleansing' }, facewash: { step: 'cleansing' },
  toner: { step: 'toner' },
  serum: { step: 'serum' },
  emulsion: { step: 'emulsion' }, cream: { step: 'cream' }, eyecream: { step: 'eyecream' },
  base: { step: 'base' }, sunscreen: { step: 'base' },
  moisture: { concerns: ['moisture'] },
  pores: { concerns: ['pores'] },
  sensitive: { concerns: ['sensitive'] },
  aging: { concerns: ['aging'] },
  brightening: { concerns: ['brightening'] },
}

/** URL や「迷ったらここから」の指定を条件に変換する。指定が無ければ null */
export function criteriaFromLink(cat?: string | null, query?: string | null): Criteria | null {
  const fromCat = cat && Object.hasOwn(LEGACY_CAT, cat) ? LEGACY_CAT[cat] : null
  if (!fromCat && !query) return null
  return { ...DEFAULT_CRITERIA, ...fromCat, query: query ?? '' }
}

/** sessionStorage の保存値を、今の選択肢にあるものだけ復元する */
export function parseSavedCriteria(saved: string | null): Criteria | null {
  if (!saved) return null
  try {
    const value = JSON.parse(saved) as Partial<Criteria>
    return {
      query: typeof value.query === 'string' ? value.query : '',
      step: STEPS.find((item) => item.id === value.step)?.id ?? 'all',
      concerns: CONCERNS.map((item) => item.id).filter((id) => value.concerns?.includes(id)),
      prices: PRICE_BANDS.map((item) => item.id).filter((id) => value.prices?.includes(id)),
      sort: SORTS.find((item) => item.id === value.sort)?.id ?? 'recommended',
    }
  } catch {
    return null
  }
}
