// トップの肌診断の直後に置く、目的別の入口3枚。何の入口かがイラストで分かるようにする。
import Link from 'next/link'
import styles from './Home.module.css'

const ENTRIES = [
  { href: '/pore-diagnosis', tone: 'illusPink', icon: <PoreIllustration />, title: '毛穴タイプ診断', text: '毛穴の目立ち方からタイプを判定し、タイプに合ったケアの進め方と商品をご案内します。', cta: '診断してみる' },
  // 商品は、下の「商品をさがす」で探し方（悩み／カテゴリ）を選んでから一覧へ進む
  { href: '#search', tone: 'illusTeal', icon: <ItemsIllustration />, title: '商品を探す', text: '悩みからでも、カテゴリからでも。ゆんが紹介してきた商品をまとめて探せます。', cta: '商品を探す' },
  { href: '/column', tone: 'illusCream', icon: <ColumnIllustration />, title: 'コラム', text: '成分や処方の解説と、肌悩みに合わせた選び方を記事で読めます。', cta: 'コラム一覧へ' },
]

export default function HomeEntries() {
  return (
    <section className="yd-block yd-wrap" aria-labelledby="home-entry-heading">
      <div className="yd-sec-head yd-rv">
        <p className="yd-sec-eyebrow">GUIDE</p>
        <h2 id="home-entry-heading" className="yd-title">目的に合わせて選ぶ</h2>
        <p>診断したい、商品を探したい、コラムを読みたい。目的に合った入り口からどうぞ。</p>
      </div>
      <ul className={styles.entries}>
        {ENTRIES.map((entry, index) => (
          <li key={entry.href} className="yd-rv" style={{ '--d': index } as React.CSSProperties}>
            <Link href={entry.href} className={styles.entry}>
              <span className={`${styles.illus} ${styles[entry.tone]}`}>{entry.icon}</span>
              <h3 className="yd-title">{entry.title}</h3>
              <p>{entry.text}</p>
              <span className={styles.entryCta}>{entry.cta} <span aria-hidden="true">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

const illustration = {
  width: 72,
  height: 72,
  viewBox: '0 0 72 72',
  fill: 'none',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
}

// 肌と虫めがね
function PoreIllustration() {
  return (
    <svg {...illustration} stroke="#b0766c">
      <ellipse cx="31" cy="35" rx="19" ry="23" />
      <g fill="#b0766c" stroke="none">
        <circle cx="25" cy="38" r="1.4" /><circle cx="31" cy="42" r="1.4" /><circle cx="36" cy="37" r="1.4" /><circle cx="28" cy="47" r="1.4" />
      </g>
      <circle cx="49" cy="47" r="10" stroke="#5f8b90" />
      <path d="m56.5 54.5 7 7" stroke="#5f8b90" />
    </svg>
  )
}

// 並んだボトル
function ItemsIllustration() {
  return (
    <svg {...illustration} stroke="#5f8b90">
      <rect x="10" y="22" width="11" height="26" rx="3" /><path d="M13 22v-5h5v5" />
      <rect x="27" y="16" width="13" height="32" rx="3" /><path d="M31 16v-4h5v4" />
      <rect x="46" y="25" width="10" height="23" rx="4" /><path d="M49 25v-4h4v4" />
      <path d="M6 52h60" />
    </svg>
  )
}

// 開いた読みもの
function ColumnIllustration() {
  return (
    <svg {...illustration} stroke="#a98f56">
      <path d="M36 19c-6-5-15-6-25-4v39c10-2 19-1 25 4 6-5 15-6 25-4V15c-10-2-19-1-25 4Z" />
      <path d="M36 19v39" />
      <path d="M18 26c4-.5 8 0 11 1.500M18 34c4-.5 8 0 11 1.500M18 42c4-.5 8 0 11 1.500" />
      <path d="M43 27.500c3-1.500 7-2 11-1.500M43 35.500c3-1.500 7-2 11-1.500" stroke="#c08d85" />
    </svg>
  )
}
