import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState, useEffect } from 'react'
import { canRecommend, checkedDate, reviewPath, type Product, type Step } from './catalog'

export function ProductPhoto({product, note}: { product: Product; note: string }) {
  const photo = product.photo
  return <>
    <Image src={'/global/assets/' + photo.file} alt={product.name + ', ' + product.size}
      width={photo.width} height={photo.height} loading="eager" unoptimized />
    <span className="v-note">{note}</span>
    {product.editionMatched && <span className="stamp">Edition checked</span>}
  </>
}

export function PriceInfo({product}: { product: Product }) {
  return <div className="price-row">
    <div><strong className="price">¥{product.jpPrice.toLocaleString('en-US')}</strong><small>Japan, tax incl.</small>
      <time dateTime={product.jpChecked}>Checked {checkedDate(product.jpChecked)}</time></div>
    <div><strong className="price">US&#36;{product.usPrice.toFixed(2)}</strong><small>YesStyle, US delivery</small>
      <time dateTime={product.usChecked}>Checked {checkedDate(product.usChecked)}</time></div>
    <div><span className="stock">{product.inStock ? '● In stock' : 'Out of stock'}</span><small>YesStyle, US delivery</small>
      <time dateTime={product.stockChecked}>Checked {checkedDate(product.stockChecked)}</time></div>
  </div>
}

function RewardsCode() {
  const [status, setStatus] = useState('')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText('YUNJP29')
      setStatus('Copied — YUNJP29')
    } catch {
      setStatus('Copy manually — YUNJP29')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 3500)
  }
  return <button type="button" className="code-chip" aria-live="polite" onClick={copy}>
    {status || <>Rewards Code: YUNJP29<span className="screen-only"> — tap to copy</span></>}
  </button>
}

export function Shop({product, showReview = false}: {product: Product; showReview?: boolean}) {
  return <>
    <div className="shop-row">
      {canRecommend(product) && <a className="btn btn-solid" href={product.affiliate || product.listing} rel={product.affiliate ? 'sponsored noopener' : 'noopener'}>View YesStyle listing</a>}
      <RewardsCode />
      {showReview && <Link href={reviewPath} className="btn btn-ghost">Full review</Link>}
    </div>
    <p className="disclosure">{product.affiliate ? 'I may earn a commission through this link or when you use my Rewards Code.' : 'I may earn a commission when you use my Rewards Code at checkout.'}</p>
  </>
}

export function ProductCard({product, step, position}: {product: Product | undefined; step: Step; position: number}) {
  const number = String(position).padStart(2, '0')
  if (!product || !canRecommend(product)) return <article className="card" id={step.id}>
    <div className="card-body"><h2>{step.name}</h2><p>No in-stock pick for this combination yet.</p>
      {product && <p className="source">US availability checked <time dateTime={product.stockChecked}>{checkedDate(product.stockChecked)}</time></p>}</div>
  </article>
  return <article className="card" id={step.id} aria-labelledby={step.id + '-title'}>
    <div className="card-grid">
      <div className="card-photo">
        <ProductPhoto product={product} note={'Step ' + number + ' — ' + step.name + ' · ' + step.note} />
      </div>
      <div className="card-body">
        <div className="card-top"><div><span className="step-tag">Step {number} · {step.name} — {step.note}</span><h2 id={step.id + '-title'}>{product.name}</h2></div><span className="verdict-badge">Pick for dry + spots</span></div>
        <p className="why">{product.purpose} <b>Good fit if</b> · {product.fit} <b>{product.noteLabel}</b> · {product.note}</p>
        <p className="source">Verdict source · {product.sourceUrl ? <a href={product.sourceUrl}>{product.source}</a> : product.source}</p>
        <div className="meta-grid">
          <div><h3>Edition reviewed</h3><p>{product.edition} · {product.size}</p></div>
          <div><h3>Prices and availability</h3><PriceInfo product={product}/></div>
        </div>
        <Shop product={product} showReview={step.key === 'serum'} />
        <p className="source"><a href={product.jpSource}>Japan retail source</a></p>
      </div>
    </div>
  </article>
}
