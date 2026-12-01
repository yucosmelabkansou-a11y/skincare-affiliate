'use client'

// トップの「商品をさがす」。入口は1つにまとめ、悩み／カテゴリの探し方を切り替える。
// どちらの候補も、行き先は同じ商品一覧（/products に条件を付けて開く）。
import Link from 'next/link'
import { useRef, useState } from 'react'
import styles from './HomeSearch.module.css'

const MODES = [
  {
    id: 'concern',
    label: '悩みから探す',
    chips: [
      ['乾燥・うるおい不足', 'moisture'],
      ['毛穴の目立ち', 'pores'],
      ['シミ・くすみ', 'brightening'],
      ['ハリ不足・エイジングケア', 'aging'],
      ['ゆらぎやすい・敏感', 'sensitive'],
      ['目もとの悩み', 'eyecream'],
    ],
  },
  {
    id: 'category',
    label: 'カテゴリから探す',
    chips: [
      ['化粧水', 'toner'],
      ['乳液', 'emulsion'],
      ['クリーム', 'cream'],
      ['美容液', 'serum'],
      ['クレンジング・洗顔', 'cleansing'],
      ['アイクリーム', 'eyecream'],
    ],
  },
] as const

type ModeId = (typeof MODES)[number]['id']

export default function HomeSearch() {
  const [mode, setMode] = useState<ModeId>('concern')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const moveTab = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next = (index + (event.key === 'ArrowRight' ? 1 : MODES.length - 1)) % MODES.length
    setMode(MODES[next].id)
    tabs.current[next]?.focus()
  }

  return (
    <section id="search" className="yd-block yd-wrap" aria-labelledby="home-search-heading">
      <div className="yd-sec-head yd-rv">
        <p className="yd-sec-eyebrow">ITEMS</p>
        <h2 id="home-search-heading" className="yd-title">商品をさがす</h2>
        <p>ゆんが紹介してきた商品は、悩みからでもカテゴリからでも探せます。どちらの入り口でも一覧は同じです。</p>
      </div>

      <div className={`${styles.card} yd-rv`}>
        <div className={styles.top}>
          <span className={styles.icon}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.6-4.6" />
            </svg>
          </span>
          <div className={styles.text}>
            <h3 className="yd-title">探し方を選ぶ</h3>
            <p>入り口を選ぶと、下の候補が切り替わります。</p>
          </div>
          <Link href="/products" className={styles.all}>商品一覧へ <span aria-hidden="true">→</span></Link>
        </div>

        <div className={styles.tabs} role="tablist" aria-label="商品の探し方">
          {MODES.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => { tabs.current[index] = node }}
              type="button"
              role="tab"
              id={`search-tab-${item.id}`}
              aria-selected={mode === item.id}
              aria-controls={`search-panel-${item.id}`}
              tabIndex={mode === item.id ? 0 : -1}
              className={styles.tab}
              onClick={() => setMode(item.id)}
              onKeyDown={(event) => moveTab(event, index)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {MODES.map((item) => (
          <ul
            key={item.id}
            id={`search-panel-${item.id}`}
            role="tabpanel"
            aria-labelledby={`search-tab-${item.id}`}
            className={styles.chips}
            hidden={mode !== item.id}
          >
            {item.chips.map(([label, cat]) => (
              <li key={label}><Link href={`/products?cat=${cat}`} className={styles.chip}>{label}</Link></li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
