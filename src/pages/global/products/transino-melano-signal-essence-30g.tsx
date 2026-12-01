import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, type ReactNode } from 'react'
import { Ruler, Shell } from '@/features/global/Shell'
import { PriceInfo, ProductPhoto, Shop } from '@/features/global/ProductCard'
import { reviewPath, routinePath, serum, serumLabel } from '@/features/global/catalog'

function Panel({title, open, children}: {title: string; open?: boolean; children: ReactNode}) {
  return <details className="acc" open={open}>
    <summary>{title}<span className="chev" aria-hidden="true" /></summary>
    <div className="acc-body">{children}</div>
  </details>
}

function Formula() {
  const section = useRef<HTMLElement>(null)
  useEffect(() => {
    let expanded: HTMLDetailsElement[] | null = null
    const openForPrint = () => {
      if (expanded) return
      expanded = Array.from(section.current?.querySelectorAll<HTMLDetailsElement>('details:not([open])') || [])
      expanded.forEach(panel => { panel.open = true })
    }
    const restore = () => {
      expanded?.forEach(panel => { panel.open = false })
      expanded = null
    }
    window.addEventListener('beforeprint', openForPrint)
    window.addEventListener('afterprint', restore)
    return () => {
      window.removeEventListener('beforeprint', openForPrint)
      window.removeEventListener('afterprint', restore)
    }
  }, [])
  return <section ref={section} aria-labelledby="ingredients-title">
    <h2 className="serif ingredients-title" id="ingredients-title">Ingredients, in English</h2>
    <p className="review-note">Translated in the order listed on the current Japanese label for the reviewed 30 g edition.</p>
    <Panel title={'Active ingredients — ' + serumLabel.active.length} open>
      <div className="ing-grid">{serumLabel.active.map(name => <span key={name}><b>{name}</b></span>)}</div>
    </Panel>
    <Panel title={'Other ingredients — ' + serumLabel.other.length + ', translated'}>
      <div className="ing-grid">{serumLabel.other.map(name => <span key={name}>{name}</span>)}</div>
    </Panel>
    <Panel title="30 g vs 50 g — how to tell them apart">
      <table className="vs-table"><thead><tr><th scope="col">Identifier</th><th scope="col">30 g · reviewed</th><th scope="col">50 g</th></tr></thead>
        <tbody><tr><th scope="row">Net weight</th><td>Look for “30 g” on the carton.</td><td>Look for “50 g” on the carton.</td></tr>
        <tr><th scope="row">Edition check</th><td>Match the JAN {serumLabel.jan}.</td><td>A separate size in this line. Select the 30 g option for the reviewed edition.</td></tr></tbody>
      </table>
      <p><a href={serumLabel.editionSource}>See the manufacturer’s 30 g listing</a></p>
    </Panel>
    <p className="source"><a href={serumLabel.source}>Read the manufacturer’s full ingredient list</a> · Daiichi Sankyo Healthcare</p>
  </section>
}

export default function TransinoReview() {
  return <Shell path={reviewPath} title="Transino Melano Signal Essence 30 g" description="Yun’s review of the Japanese 30 g edition, including the ingredient label, barcode, shopping notes and place in a dry-skin routine.">
    <div className="wrap">
      <div className="routine-head"><p className="step-label">Product review · Step 02 of the dry skin &amp; dark spots routine</p>
        <h1 className="rise">Transino Melano Signal Essence <em>30 g</em></h1>
        <p className="lede rise-2">My pick for dark-spot prevention if vitamin C serums haven’t agreed with your skin. It has a milky, moisturizing feel.</p><Ruler />
      </div>
      <section className="block" aria-label="Product review"><div className="review-hero">
        <div className="review-photo">
          <div className="review-picture"><ProductPhoto product={serum} note="Reviewed in hand · Japanese 30 g tube" /></div>
          <p className="review-note">Photographed by Yun. Silver tube, blue cap. {serum.edition} · {serum.size}.</p>
          <div className="barcode"><Image src={'/global/assets/' + serumLabel.jan + '.svg'} width={203} height={58} unoptimized alt="" />
            <p><b>{serumLabel.jan}</b></p><p>Japanese barcode (JAN) on the 30 g carton</p></div>
        </div>
        <div>
          <h2 className="serif">Who it’s for</h2>
          <ul className="fit-list"><li>{serum.fit}</li><li>You like a milky, moisturizing feel in a serum.</li></ul>
          <div className="callout"><h3>What to expect from dark-spot prevention</h3><p>The Japanese label describes helping to <b>suppress melanin production to prevent dark spots and freckles</b>. Fading an existing mark is a different goal.</p></div>
          <div className="callout"><h3>What “quasi-drug” means</h3><p>In Japan, this serum is a quasi-drug, a product category with specific labelled uses. Its Japanese label lists the two active ingredients separately from the rest of the formula.</p></div>
          <h3>Where it goes in your routine</h3>
          <div className="order-row"><span>Lotion</span><i aria-hidden="true">→</i><span><b>Transino Essence</b></span><i aria-hidden="true">→</i><span>Moisturiser</span><i aria-hidden="true">→</i><span>Sunscreen (AM)</span></div>
          <p className="review-note">Apply after lotion and before moisturiser, following the Japanese label.</p>
          <div className="shop-block"><PriceInfo product={serum}/><Shop product={serum}/></div>
          <p className="source">{serum.source} · <a href={serum.jpSource}>Japan retail source</a></p>
        </div>
      </div>
        <Formula />
      </section>
      <div className="card-links"><Link href={routinePath} className="btn btn-ghost">← Back to the four-step routine</Link></div>
    </div>
  </Shell>
}
