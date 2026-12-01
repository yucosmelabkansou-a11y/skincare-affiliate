// サイトトップのアーチに出す、ゆんの選定アイテム。並びと名前はトップページモック（メディア型）のとおり。
// 価格を出す商品は products.csv の値を使う（隣の小カードと食い違わないようにする）。
import { getProducts } from './parseCSV'
import { splitPrice } from './price'
import type { DoorItem } from '@/components/design/DoorShuffle'

type Selection = Omit<DoorItem, 'note'> & ({ productId: string } | { note: string })

const SELECTION: Selection[] = [
  { tone: 'pink', tag: '化粧水', lines: ['カルテHD', 'モイスチュア ローション'], productId: '35' },
  { tone: 'teal', tag: 'フェイスクリーム', lines: ['キュレル', '潤浸保湿フェイスクリーム'], productId: '203' },
  { tone: 'cream', tag: '先行乳液', lines: ['ケアセラAP', '先行乳液'], note: 'コラムで使い方を紹介' },
  { tone: 'rose', tag: 'ナイトクリーム', lines: ['ミノン', 'モイストチャージ クリーム'], note: '愛用アイテム' },
]

export function getDoorItems(): DoorItem[] {
  const products = getProducts().filter((product) => product.is_published)
  return SELECTION.flatMap((item) => {
    const { tone, tag, lines } = item
    if ('note' in item) return [{ tone, tag, lines, note: item.note }]
    // 非公開にした商品は表紙にも出さない
    const product = products.find((candidate) => candidate.id === item.productId)
    return product ? [{ tone, tag, lines, note: splitPrice(product.price).amount }] : []
  })
}
