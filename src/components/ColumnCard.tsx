// コラム一覧ページ専用のカード（左にアイキャッチ、右に日付とタイトル）

import Link from 'next/link'
import type { Article } from '@/lib/articles'
import { eyecatchOf } from '@/lib/eyecatch'
import styles from './ColumnCard.module.css'

export default function ColumnCard({ article }: { article: Article }) {
  const src = eyecatchOf(article)

  return (
    <Link href={`/column/${article.slug}`} className={styles.card}>
      <div className={styles.thumb}>
        {src && <img src={src} alt="" width={1200} height={630} loading="lazy" />}
      </div>
      <div className={styles.text}>
        <time className={styles.date} dateTime={article.publishedAt}>
          {article.publishedAt.replaceAll('-', '.')}
        </time>
        <h2 className={styles.title}>{article.title}</h2>
      </div>
    </Link>
  )
}
