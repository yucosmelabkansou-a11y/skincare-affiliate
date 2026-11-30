// トップのコラム欄：最新の数本だけを大きなアイキャッチカードで見せ、残りは一覧ページへ。
import Image from 'next/image'
import Link from 'next/link'
import { getAllArticles } from '@/lib/articles'
import { eyecatchOf } from '@/lib/eyecatch'
import styles from './Home.module.css'

const LATEST = 4

export default function HomeColumns() {
  const articles = getAllArticles('column')
  if (articles.length === 0) return null

  return (
    <section id="journal" className="yd-block yd-wrap" aria-labelledby="home-column-heading">
      <div className="yd-sec-head yd-rv">
        <p className="yd-sec-eyebrow">COLUMN</p>
        <h2 id="home-column-heading" className="yd-title">新着コラム</h2>
        <p>成分や処方、肌悩みに合わせた選び方を解説しています。</p>
      </div>

      <ul className={styles.columns}>
        {articles.slice(0, LATEST).map((article) => {
          const src = eyecatchOf(article)
          return (
            <li key={article.slug} className="yd-rv">
              <Link href={`/column/${article.slug}`} className={styles.column}>
                <span className={styles.thumb}>
                  {src && <Image src={src} alt="" fill sizes="(max-width: 719px) 92vw, 500px" />}
                </span>
                <span className={styles.columnText}>
                  <time dateTime={article.publishedAt}>{article.publishedAt.replaceAll('-', '.')}</time>
                  <h3>{article.title}</h3>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>

      <p className={styles.more}>
        <Link href="/column" className="yd-ghost-btn">コラムをすべて見る（{articles.length}本） <span aria-hidden="true">→</span></Link>
      </p>
    </section>
  )
}
