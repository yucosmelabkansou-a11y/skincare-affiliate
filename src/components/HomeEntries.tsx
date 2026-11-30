// トップの入口カード。商品は一覧を並べず、検索ページへの入口1枚にまとめる。
import Link from 'next/link'
import styles from './Home.module.css'

const ENTRIES = [
  { href: '/pore-diagnosis', tone: 'pink', eyebrow: 'PORE CHECK', title: '毛穴タイプ診断', text: '16問で毛穴の傾向を整理して、ケアの方向を確認できます。', cta: '毛穴診断をはじめる' },
  { href: '/products', tone: 'teal', eyebrow: 'ITEMS', title: '商品を探す', text: '商品名・ブランド・成分、肌悩みや価格帯で絞り込めます。', cta: '検索ページへ' },
  { href: '/qa', tone: 'mix', eyebrow: 'Q & A', title: 'インスタライブQ&A', text: 'インスタライブで届いた質問への回答をまとめています。', cta: 'Q&Aを読む' },
] as const

export default function HomeEntries() {
  return (
    <section className="yd-block yd-wrap" aria-labelledby="home-entry-heading">
      <h2 id="home-entry-heading" className="sr-only">診断・商品・Q&Aの入口</h2>
      <ul className={styles.entries}>
        {ENTRIES.map((entry) => (
          <li key={entry.href} className="yd-rv">
            <Link href={entry.href} className={`${styles.entry} ${styles[entry.tone]}`}>
              <span className={styles.entryEyebrow}>{entry.eyebrow}</span>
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
