import Link from 'next/link'
import { Ruler, Shell } from '@/features/global/Shell'
import { finderPath, products, reviewPath, routinePath, steps } from '@/features/global/catalog'
import StepNav from '@/features/global/StepNav'
import { ProductCard } from '@/features/global/ProductCard'

export default function Routine() {
  return <Shell path={routinePath} title="Dry skin, dark spots & dullness" description="Four Japanese skincare steps for dry skin and dark-spot prevention, with Yun’s reviewed editions, prices and use notes.">
    <StepNav />
    <div className="wrap">
      <div className="routine-head">
        <h1 className="rise">Dry skin, <em>dark spots &amp; dullness</em></h1>
        <p className="lede rise-2">Four steps in the order you use them, with sunscreen to finish in the morning.</p><Ruler />
      </div>
      <div className="howto"><div><p><b>How to choose for this combination.</b> For skin that looks dull when it feels dry, start with a comfortable layer of moisture. For dark-spot prevention, choose a serum or gel-cream that fits the routine you already use.</p></div>
        <div><p><b>How to read each card.</b> The stamp means I matched the formula and size I reviewed to the YesStyle listing. Prices and stock are dated observations for that edition.</p></div></div>
      {steps.map((step, i) => <ProductCard key={step.id} step={step} position={i + 1} product={products.find(p => p.step === step.key)} />)}
      <div className="card-links"><Link href={finderPath} className="btn btn-ghost">← Back to the finder</Link> <Link href={reviewPath} className="btn btn-ghost">Transino full review →</Link></div>
    </div>
  </Shell>
}
