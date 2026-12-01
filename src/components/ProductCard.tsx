'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Product } from '@/types/product'
import { getProductImageSrc, isOfficialImage } from '@/lib/productImage'
import { splitPrice } from '@/lib/price'
import { stepOf, type StepId } from '@/lib/categories'
import AffiliateLink from './AffiliateLink'

type Props = {
  product: Product
  onClick: () => void
  /** 一覧が切り替わった時に順番に現れる。null なら動かさない */
  enterIndex: number | null
}

// 写真の下地の色（モックの6色）。クリーム系は2色を交互にして単調にしない
const STEP_GRADIENT: Record<StepId, [string, string]> = {
  all: ['yd-g-sand', 'yd-g-sand'],
  cleansing: ['yd-g-sky', 'yd-g-sky'],
  toner: ['yd-g-teal', 'yd-g-sky'],
  serum: ['yd-g-sand', 'yd-g-rose'],
  emulsion: ['yd-g-pink', 'yd-g-teal'],
  cream: ['yd-g-pink', 'yd-g-teal'],
  eyecream: ['yd-g-pink', 'yd-g-teal'],
  base: ['yd-g-lemon', 'yd-g-lemon'],
}

export default function ProductCard({ product, onClick, enterIndex }: Props) {
  const [imageFailed, setImageFailed] = useState(false)
  const imageSrc = imageFailed ? '' : getProductImageSrc(product)
  const gradient = STEP_GRADIENT[stepOf(product) ?? 'all'][Number(product.id) % 2]
  const price = splitPrice(product.price)

  return (
    <article
      className={`yd-pcard${enterIndex === null ? '' : ' yd-pcard-entering'}`}
      style={enterIndex === null ? undefined : ({ '--i': Math.min(enterIndex, 8) } as React.CSSProperties)}
    >
      <button type="button" className="yd-popen" onClick={onClick} aria-label={`${product.brand} ${product.name} の詳細`}>
        <span className={`yd-pimg ${isOfficialImage(imageSrc) ? 'yd-pimg-official' : gradient}`}>
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              sizes="(max-width: 719px) 50vw, 250px"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <>
              <span className="yd-pcat" aria-hidden="true">{product.category}</span>
              <span className="yd-pbottle" aria-hidden="true" />
              <span className="yd-photo-note" aria-hidden="true">写真準備中</span>
            </>
          )}
          {product.instagram_url && (
            <span className="yd-pbadge yd-pbadge-ig" aria-hidden="true">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#a06a62" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="1" fill="#a06a62" stroke="none" />
              </svg>
            </span>
          )}
          {product.is_yun_must && <span className="yd-pbadge yd-pbadge-must">MUST</span>}
        </span>

        <span className="yd-pbody">
          <span className="yd-pbrand">{product.brand}</span>
          <span className="yd-pname">{product.name}</span>
          {product.tags.length > 0 && (
            <span className="yd-ptags">
              {product.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
            </span>
          )}
        </span>
      </button>

      <p className="yd-pprice">
        {price.approx && <small>{price.approx}</small>}
        <span>{price.amount}</span>
        {price.rest && <small className="yd-price-rest">{price.rest}</small>}
      </p>

      {(product.amazon_url || product.rakuten_url) && (
        <div className="yd-plinks">
          {product.amazon_url && (
            <AffiliateLink
              href={product.amazon_url}
              store="amazon"
              productId={product.id}
              productName={product.name}
              brand={product.brand}
              placement="product_card"
            >
              Amazon
            </AffiliateLink>
          )}
          {product.rakuten_url && (
            <AffiliateLink
              href={product.rakuten_url}
              store="rakuten"
              productId={product.id}
              productName={product.name}
              brand={product.brand}
              placement="product_card"
            >
              楽天
            </AffiliateLink>
          )}
        </div>
      )}
    </article>
  )
}
