// 表紙コラージュ（アーチ型の写真＋浮遊する小カード4枚）。装飾なので読み上げ対象外。
// 写真はすべて Yun の撮影。商品の価格は products.csv の実データ。
import Image from 'next/image'
import { getProducts } from '@/lib/parseCSV'
import { getProductImageSrc } from '@/lib/productImage'
import { splitPrice } from '@/lib/price'
import { resultTypes } from '@/lib/diagnosis'

// 人物の写真が撮れたら、ここを差し替える（アーチは縦長 218×320）
const ARCH_PHOTO = '/images/IMG_1058.jpg'

const PRODUCT_CARDS = [
  { slot: 'yd-fc-a', id: '35', lines: ['カルテHD', 'モイスチュア ローション'] },
  { slot: 'yd-fc-d', id: '203', lines: ['キュレル', '潤浸保湿フェイスクリーム'] },
] as const

export default function CoverCollage({ arch }: { arch?: React.ReactNode }) {
  const products = getProducts().filter((product) => product.is_published)
  // 注目成分は、乾燥肌の結果ページで「まず取り入れたい成分」に出る2つをそのまま使う
  const ingredients = resultTypes.dry.recommendedIngredients.slice(0, 2).join('・')
  const [cardA, cardD] = PRODUCT_CARDS.map((card) => {
    const product = products.find((item) => item.id === card.id)
    if (!product) return null
    const photo = getProductImageSrc(product)
    return (
      <div key={card.id} className={`yd-float ${card.slot}`}>
        <div className="yd-fc-head">
          <div className="yd-fc-thumb">
            {photo && <Image src={photo} alt="" fill sizes="60px" />}
          </div>
          <div>
            <div className="yd-fc-name">{card.lines[0]}<br />{card.lines[1]}</div>
            <div className="yd-fc-price">{splitPrice(product.price).amount}</div>
          </div>
        </div>
      </div>
    )
  })

  return (
    <div className="yd-collage yd-load" style={{ '--d': 3 } as React.CSSProperties} aria-hidden="true">
      <div className="yd-arch-ring" />
      <div className="yd-arch">
        {arch ?? <Image src={ARCH_PHOTO} alt="" fill sizes="218px" loading="eager" fetchPriority="high" />}
      </div>

      {cardA}

      <div className="yd-float yd-fc-b">
        <div className="yd-fc-tag">あなたの肌タイプ</div>
        <div className="yd-fc-big">乾燥・敏感寄り</div>
      </div>

      <div className="yd-float yd-fc-c">
        <div className="yd-fc-tag">注目したい成分</div>
        <div className="yd-fc-big">{ingredients}</div>
      </div>

      {cardD}
    </div>
  )
}
