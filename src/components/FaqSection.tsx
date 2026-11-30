// FAQ — 5問 + FAQPage JSON-LD
// HTMLモックの FAQ セクションを移植

import SectionLabel from './SectionLabel'

const FAQ_DATA = [
  {
    q: 'どんな基準でアイテムを選んでいますか？',
    a: '流行や話題性ではなく、「処方の意図が明確か」「使い続けられる価格と量か」「肌が静かに整うか」の3点で選んでいます。元化粧品研究・商品企画の視点と、29年間ノーファンデで過ごしてきた経験の両方で確かめています。',
  },
  {
    q: '掲載商品は購入できますか？',
    a: '各アイテムにAmazon・楽天市場へのリンクを用意しています。リンク経由の購入で紹介料が支払われることがありますが、価格は通常購入と変わりません。韓国コスメやデパコスなど一部商品は、ブランド公式サイトからの購入を推奨しています。',
  },
  {
    q: '肌悩みからおすすめを知りたいときは？',
    a: 'カテゴリーや肌悩みで絞り込める検索機能があります。自分の肌の傾向を知りたい方は、肌診断（8問）と毛穴診断（16問）もご利用ください。',
  },
  {
    q: 'ノーファンデを続けるコツはありますか？',
    a: '鍵は保湿とUVの2つです。朝は導入美容液→保湿→トーンアップUV、夜はクリームでしっかり閉じ込める。詳しくはコラムでも解説しています。',
  },
  {
    q: '更新やお知らせはどこで受け取れますか？',
    a: '最新の情報はInstagram @yun.skincare_（フォロワー6万人超え）で配信しています。新しいアイテムの追加や肌悩み別の特集もこちらでお知らせします。',
  },
] as const

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="faq-section"
      style={{
        background:
          'var(--bg-warm)',
        borderTop: '1px solid var(--line-soft)',
      }}
      aria-labelledby="faq-heading"
    >
      <h2 id="faq-heading" className="sr-only">
        よくあるご質問
      </h2>
      <SectionLabel en="FAQ" jp="よくあるご質問" />

      <div
        className="max-w-md mx-auto"
        style={{ borderTop: '1px solid var(--line)' }}
      >
        {FAQ_DATA.map((f, i) => (
          <details
            key={i}
            className="group"
            style={{ borderBottom: '1px solid var(--line)' }}
          >
            <summary
              className="flex items-start justify-between gap-4 cursor-pointer py-6 list-none"
              style={{
                fontFamily: 'var(--font-jp)',
                fontWeight: 500,
                fontSize: '14px',
                lineHeight: 1.7,
                letterSpacing: '0.04em',
                color: 'var(--ink)',
              }}
            >
              <span>
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'normal',
                    fontWeight: 400,
                    fontSize: '13px',
                    color: 'var(--gold-deep)',
                    marginRight: 10,
                  }}
                >
                  Q.
                </span>
                {f.q}
              </span>
              <span
                className="shrink-0 transition-transform group-open:rotate-45"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 400,
                  fontSize: 22,
                  color: 'var(--gold-deep)',
                  marginTop: -2,
                }}
                aria-hidden
              >
                +
              </span>
            </summary>
            <div
              className="pb-6 pl-7 pr-2"
              style={{
                fontFamily: 'var(--font-jp-alt)',
                fontWeight: 400,
                fontSize: 13,
                lineHeight: 2.1,
                letterSpacing: '0.04em',
                color: 'var(--ink-soft)',
              }}
            >
              {f.a}
            </div>
          </details>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </section>
  )
}
