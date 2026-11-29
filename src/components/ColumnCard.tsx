// コラム一覧ページ専用のカード（左にアイキャッチ、右に日付とタイトル）

import fs from 'node:fs'
import path from 'node:path'
import Link from 'next/link'
import type { Article } from '@/lib/articles'
import styles from './ColumnCard.module.css'

// アイキャッチは public/images/column/<slug>.png（scripts/generate_column_eyecatch.py で作成）。
// 無い場合は frontmatter の hero を使い、それも無ければ無地の枠にする。
function eyecatchOf(article: Article): string | undefined {
  const own = `/images/column/${article.slug}.png`
  return fs.existsSync(path.join(process.cwd(), 'public', own)) ? own : article.hero
}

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
