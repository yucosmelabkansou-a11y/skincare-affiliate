// トップのヒーロー。アーチの中は、ゆんの選定アイテムが切り替わる表示。
import Link from 'next/link'
import CoverCollage from './design/CoverCollage'
import DoorShuffle from './design/DoorShuffle'
import { getDoorItems } from '@/lib/doorItems'

const step = (d: number) => ({ '--d': d }) as React.CSSProperties

export default function EditorialHero() {
  return (
    <section className="yd-hero yd-home-hero yd-type" aria-labelledby="home-heading">
      <p className="yd-hero-eyebrow yd-load" style={step(0)}>元化粧品研究・商品企画が作った肌診断</p>
      <h1 id="home-heading" className="yd-title yd-mincho yd-load" style={step(1)}>
        <span className="yd-phrase">たった2分の質問で</span>
        <br />
        <span className="yd-phrase">自分に合った</span>
        <span className="yd-phrase"><span className="yd-accent">スキンケア</span>がわかる</span>
      </h1>
      <p className="yd-hero-lead yd-load" style={step(2)}>約2分。お手入れや商品選びのヒントを。</p>

      <CoverCollage arch={<DoorShuffle items={getDoorItems()} />} />

      <div className="yd-cta-area yd-load" style={step(4)}>
        <Link className="yd-cta" href="/diagnosis/quiz">
          肌診断をはじめる <span className="yd-cta-arrow" aria-hidden="true">→</span>
        </Link>
        <p className="yd-cta-meta">全8問／登録不要</p>
      </div>

    </section>
  )
}
