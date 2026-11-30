// トップのヒーロー。診断トップ（/diagnosis）の表紙と同じタイポグラフィ・写真の使い方にそろえる。
import Link from 'next/link'
import CoverCollage from './design/CoverCollage'

const step = (d: number) => ({ '--d': d }) as React.CSSProperties

export default function EditorialHero() {
  return (
    <section className="yd-hero yd-home-hero yd-type" aria-labelledby="home-heading">
      <p className="yd-hero-eyebrow yd-load" style={step(0)}>元化粧品研究・商品企画が作った肌診断</p>
      <h1 id="home-heading" className="yd-title yd-load" style={step(1)}>
        <span className="yd-phrase">たった2分の質問で</span>
        <br />
        <span className="yd-phrase">自分に合った</span>
        <span className="yd-phrase"><span className="yd-accent">スキンケア</span>がわかる</span>
      </h1>
      <p className="yd-hero-lead yd-load" style={step(2)}>約2分。お手入れや商品選びのヒントを。</p>

      <CoverCollage />

      <div className="yd-cta-area yd-load" style={step(4)}>
        <Link className="yd-cta" href="/diagnosis/quiz">
          肌診断をはじめる <span className="yd-cta-arrow" aria-hidden="true">→</span>
        </Link>
        <p className="yd-cta-meta">全8問／登録不要</p>
      </div>

      <div className="yd-home-cards">
        <figure className="yd-example yd-rv">
          <figcaption>診断結果の一例</figcaption>
          <p className="yd-example-type">
            <span className="yd-phrase">乾燥肌タイプ／</span>
            <span className="yd-phrase">うるおいケアタイプ</span>
          </p>
          <dl>
            <div>
              <dt>まずするケア</dt>
              <dd>
                <span className="yd-phrase">化粧水は手で</span>
                <span className="yd-phrase">2〜3回に分けて重ねづけ</span>
              </dd>
            </div>
            <div>
              <dt>商品例</dt>
              <dd>dプログラム モイストケア ローション EX【医薬部外品】</dd>
            </div>
          </dl>
          <Link className="yd-example-link" href="/column/dry-skin-cleansing-7">関連記事を読む <span aria-hidden="true">→</span></Link>
        </figure>
      </div>

      <div className="yd-guide yd-rv" aria-label="このサイトの使い方">
        <p className="yd-guide-title yd-title">肌を知る。ケアを考える。</p>
        <ol>
          <li><span className="yd-guide-num">01</span><div><strong>肌診断</strong><p>8問から、いまの肌の傾向を整理。</p></div></li>
          <li><span className="yd-guide-num">02</span><div><strong>お手入れの方法を知る</strong><p>洗顔や保湿のしかた、取り入れたい成分を確認できます。</p></div></li>
          <li><span className="yd-guide-num">03</span><div><strong>記事・Q&Aを読む</strong><p>スキンケアの使い方や選び方を、記事で詳しく解説。</p></div></li>
          <li><span className="yd-guide-num">04</span><div><strong>商品を検索する</strong><p>商品名・ブランド・成分から検索できます。</p></div></li>
        </ol>
      </div>
    </section>
  )
}
