import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllArticles } from '@/lib/articles'
import ColumnCard from '@/components/ColumnCard'
import styles from './column.module.css'
import { SITE_URL } from '@/lib/siteConfig'

export const metadata: Metadata = {
  title: 'コラム一覧｜スキンケアの基礎・成分・考え方',
  description:
    '元化粧品研究・商品企画を経験し、29年間、毎日ノーファンデで過ごしてきたゆんが綴るスキンケアコラム。基礎ケアの順番、注目成分の解説、季節別ケアのコツなど、毎日の美容に役立つ読み物をまとめています。',
  alternates: { canonical: `${SITE_URL}/column` },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/column`,
    title: 'コラム一覧｜yun.skincare_',
    description: '元化粧品研究・商品企画ゆんが綴るスキンケアコラム。',
    // OGP画像は app/opengraph-image.tsx で自動付与
  },
}

export default function ColumnIndexPage() {
  const articles = getAllArticles('column')

  return (
    <div className={styles.backdrop}>
      <div className="reading-index page-shell min-h-screen">
        {/* パンくず */}
        <nav
          className="px-5 pt-5 text-[10px]"
          style={{ color: 'var(--ink-mute)', letterSpacing: '0.04em' }}
          aria-label="パンくず"
        >
          <Link href="/" className="hover:opacity-70">ホーム</Link>
          <span className="mx-2">/</span>
          <span style={{ color: 'var(--ink)' }}>コラム</span>
        </nav>

        {/* Hero */}
        <section className="px-6 pt-10 pb-12 text-center">
          <div
            className="flex flex-col items-center gap-1.5 mb-7"
            style={{
              fontFamily: 'var(--font-sans)',
              fontWeight: 400,
              letterSpacing: '0.04em',
              fontSize: 13,
              color: 'var(--gold-deep)',
              textTransform: 'uppercase',
            }}
          >
            <div className="flex items-center justify-center gap-3 whitespace-nowrap">
              <span className="block w-7 h-px" style={{ background: 'var(--gold)' }} aria-hidden />
              <span>Column</span>
              <span className="block w-7 h-px" style={{ background: 'var(--gold)' }} aria-hidden />
            </div>
            <span className="whitespace-nowrap">{articles.length} articles</span>
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-jp)',
              fontWeight: 500,
              fontSize: 'clamp(20px, 5.6vw, 26px)',
              letterSpacing: '0.04em',
              color: 'var(--ink)',
              wordBreak: 'keep-all',
            }}
          >
            スキンケアの基礎と
            <br />
            成分の話
          </h1>

          <p
            className="mx-auto mt-7"
            style={{
              fontFamily: 'var(--font-jp-alt)',
              fontWeight: 400,
              fontSize: 13,
              lineHeight: 2,
              letterSpacing: '0.04em',
              color: 'var(--ink-soft)',
              maxWidth: '32ch',
            }}
          >
            毎日の小さな積み重ねが、明日の素肌をつくる。
            <br />
            元化粧品研究・商品企画のゆんが、本当に役立つスキンケアの基礎をひとつずつ綴ります。
          </p>
        </section>

        {/* 記事一覧 */}
        <section className="px-5 pb-16">
          {articles.length === 0 ? (
            <p
              className="text-center py-12"
              style={{
                fontFamily: 'var(--font-jp-alt)',
                fontSize: 13,
                color: 'var(--ink-mute)',
                letterSpacing: '0.04em',
              }}
            >
              記事を準備中です。
            </p>
          ) : (
            // div にすると共通の .reading-index のグリッド指定が当たるため ul を使う
            <ul className={styles.grid}>
              {articles.map((a) => (
                <li key={a.slug} className="grid">
                  <ColumnCard article={a} />
                </li>
              ))}
            </ul>
        )}
        </section>

        {/* ナビゲーション */}
        <section className="px-5 pb-12 text-center">
          <Link
            href="/qa"
            className="inline-flex items-center gap-3 px-7 py-3 transition-opacity hover:opacity-70"
            style={{
              fontFamily: 'var(--font-jp)',
              fontWeight: 500,
              fontSize: 13,
              letterSpacing: '0.04em',
              color: 'var(--ink)',
              border: '1px solid var(--gold)',
              background: '#fff',
            }}
          >
            インスタライブQ&Aを見る →
          </Link>
        </section>
      </div>
    </div>
  )
}

// 予約公開（articles.ts の publishAt）を反映するため10分ごとに再生成
export const revalidate = 600
