'use client'

import { useState, type CSSProperties } from 'react'
import AffiliateLink from './AffiliateLink'

export type PurchaseVariant = {
  label: string
  detail: string
  image: string
  imageCredit: string
  reference?: string
  priceLabel?: string
  amazon?: string
  rakuten?: string
  official?: string
  note?: string
  quantity?: 2
}

export type ColumnPurchaseData = {
  id: string
  brand: string
  name: string
  axis: string
  variants: PurchaseVariant[]
}

export default function ColumnPurchaseCard({ product }: { product: ColumnPurchaseData }) {
  const [selected, setSelected] = useState(0)
  const variant = product.variants[selected]
  const common = { productId: `${product.id}:${variant.label}`, productName: `${product.name} ${variant.detail}`, brand: product.brand, pageType: 'column' }
  const [source, crop] = variant.image.split('#square=')
  const values = crop?.split(',').map(Number)
  const cropStyle = values?.length === 5 && values.every(Number.isFinite) ? { '--photo-width': `${values[3] / values[2] * 100}%`, '--photo-height': `${values[4] / values[2] * 100}%`, '--photo-left': `${-values[0] / values[2] * 100}%`, '--photo-top': `${-values[1] / values[2] * 100}%` } as CSSProperties : undefined
  const image = (
    <span className={`column-purchase-photos${variant.quantity === 2 ? ' is-pair' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {cropStyle ? <span className="square-product-photo" style={cropStyle}><img src={source} alt={`${product.name} ${variant.detail}`} loading="lazy" decoding="async" /></span> : <img src={source} alt={`${product.name} ${variant.detail}`} width={180} height={180} loading="lazy" decoding="async" />}
      {variant.quantity === 2 && <img src={variant.image} alt="" width={180} height={180} loading="lazy" decoding="async" />}
    </span>
  )
  return (
    <section className="column-purchase-card" data-product-id={product.id} aria-label={`${product.name}の購入先`}>
      <div className="column-purchase-top">
        <div>
          {variant.rakuten ? <AffiliateLink {...common} href={variant.rakuten} store="rakuten" placement="column_purchase_image" className="column-purchase-image">{image}</AffiliateLink>
            : variant.amazon ? <AffiliateLink {...common} href={variant.amazon} store="amazon" placement="column_purchase_image" className="column-purchase-image">{image}</AffiliateLink>
              : variant.official ? <a href={variant.official} target="_blank" rel="noopener" className="column-purchase-image">{image}</a> : <div className="column-purchase-image">{image}</div>}
          <div className="column-purchase-credit">{variant.imageCredit}</div>
        </div>
        <div className="column-purchase-info">
          {product.brand && <div className="column-purchase-brand">{product.brand}</div>}
          <div className="column-purchase-name">{product.name}</div>
          <div className="column-purchase-price">{variant.reference ? <><b>{variant.reference}</b><span>{variant.priceLabel ?? '参考価格（税込）'}</span></> : <span>価格は購入先でご確認ください</span>}</div>
          {product.variants.length > 1 && <>
            <div className="column-purchase-label">{product.axis}を選ぶ</div>
            <div className="column-purchase-chips" role="group" aria-label={`${product.name} ${product.axis}`}>
              {product.variants.map((choice, index) => <button type="button" key={choice.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{choice.label}</button>)}
            </div>
          </>}
          <div className="column-purchase-detail" aria-live="polite">{product.variants.length > 1 ? '選択中：' : ''}{variant.detail}{variant.note && ` / ${variant.note}`}</div>
        </div>
      </div>
      <div className="column-purchase-store-heading"><span>購入先を選ぶ</span><small>最新価格・在庫は各店舗へ</small></div>
      <div className="column-purchase-stores">
        {variant.rakuten && <AffiliateLink {...common} href={variant.rakuten} store="rakuten" placement="column_purchase_button" className="column-purchase-store primary">楽天で見る <span aria-hidden="true">↗</span></AffiliateLink>}
        {!variant.amazon && !variant.rakuten && variant.official && <a href={variant.official} target="_blank" rel="noopener" className="column-purchase-store primary">公式サイトで見る <span aria-hidden="true">↗</span></a>}
        {variant.amazon && <AffiliateLink {...common} href={variant.amazon} store="amazon" placement="column_purchase_button" className="column-purchase-store">Amazonで見る <span aria-hidden="true">↗</span></AffiliateLink>}
      </div>
      {variant.official && (variant.amazon || variant.rakuten) && <div className="column-purchase-foot"><a href={variant.official} target="_blank" rel="noopener">メーカー公式情報 ↗</a></div>}
    </section>
  )
}
