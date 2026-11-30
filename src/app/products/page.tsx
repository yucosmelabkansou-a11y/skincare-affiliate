// 商品を探すページ。トップから一覧を移し、肌悩みの入口と検索・絞り込みをここにまとめる。
import type { Metadata } from 'next'
import Link from 'next/link'
import { getProducts } from '@/lib/parseCSV'
import { getProductImageSrc } from '@/lib/productImage'
import ProductList from '@/components/ProductList'
import GuideRanking from '@/components/GuideRanking'
import DesignFonts from '@/components/design/DesignFonts'
import ScrollReveal from '@/components/design/ScrollReveal'
import { SITE_URL } from '@/lib/siteConfig'

const TITLE = '商品を探す｜肌悩み・成分で絞り込むスキンケア'
const DESCRIPTION =
  '元化粧品研究・商品企画のゆんが紹介するスキンケア・ベースメイクを、商品名・ブランド・成分、肌悩みや価格帯から探せます。'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/products` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/products`,
    title: `${TITLE}｜yun.skincare_`,
    description: DESCRIPTION,
  },
}

function parseYenPrice(priceStr: string): number | null {
  const match = priceStr.match(/¥\s*([\d,]+)/)
  if (!match) return null
  const num = Number(match[1].replace(/,/g, ''))
  return Number.isFinite(num) && num > 0 ? num : null
}

export default function ProductsPage() {
  const products = getProducts().filter((product) => product.is_published)

  // 構造化データ（JSON-LD）— 検索結果リッチ表示用
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ゆんが厳選したスキンケア・ベースメイク',
    numberOfItems: products.length,
    itemListElement: products.slice(0, 30).map((p, idx) => {
      const offerPrice = parseYenPrice(p.price)
      const offerUrl = p.amazon_url || p.rakuten_url
      return {
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Product',
          name: p.name,
          brand: { '@type': 'Brand', name: p.brand },
          category: p.category,
          image: (() => {
            const imageSrc = getProductImageSrc(p)
            if (!imageSrc) return undefined
            return imageSrc.startsWith('/') ? `${SITE_URL}${imageSrc}` : imageSrc
          })(),
          description: p.review,
          offers:
            offerPrice && offerUrl
              ? {
                  '@type': 'Offer',
                  url: offerUrl,
                  price: offerPrice,
                  priceCurrency: 'JPY',
                  availability: 'https://schema.org/InStock',
                }
              : undefined,
        },
      }
    }),
  }

  return (
    <div className="products-page page-shell yd-surface">
      <DesignFonts />
      <ScrollReveal />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <nav className="px-5 pt-5 text-[12px]" style={{ color: 'var(--ink-mute)' }} aria-label="パンくず">
        <Link href="/" className="hover:opacity-70">ホーム</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--ink)' }}>商品を探す</span>
      </nav>

      <header className="yd-type text-center px-5 pt-8">
        <h1 className="yd-title text-[28px]">商品を探す</h1>
      </header>

      <GuideRanking />

      {/* 注意書き（商品の購入リンクより前に出す） */}
      <div className="px-5 pt-6 text-center space-y-0.5" style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.8 }}>
        <p>※本サイトはアフィリエイトリンクを含みます</p>
        <p>※一部ブランド様よりご提供頂いた商品も含みます</p>
        <p>※韓国コスメ、デパコスなどの一部商品はブランド公式サイトからの購入を推奨しています</p>
      </div>

      <div id="products" />
      <ProductList products={products} />
    </div>
  )
}
