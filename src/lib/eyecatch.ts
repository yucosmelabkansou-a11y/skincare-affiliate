// アイキャッチは public/images/column/<slug>.png（scripts/generate_column_eyecatch.py で作成）。
// 無い場合は frontmatter の hero を使い、それも無ければ無地の枠にする。
import fs from 'node:fs'
import path from 'node:path'
import type { Article } from '@/lib/articles'

export function eyecatchOf(article: Article): string | undefined {
  const own = `/images/column/${article.slug}.png`
  return fs.existsSync(path.join(process.cwd(), 'public', own)) ? own : article.hero
}
