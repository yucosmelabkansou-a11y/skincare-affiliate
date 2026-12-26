import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import ColumnPurchaseCard, { type ColumnPurchaseData } from '@/components/ColumnPurchaseCard'
import columnPurchaseData from '@/data/columnPurchaseCards.json'

// 横スクロール可能なテーブルラッパー（スマホでセル列がズレるのを防ぐ）
const mdComponents: Components = {
  p: ({ node, children, ...props }) => {
    const content = node?.children
    const isDisclosure = content?.length === 1
      && content[0].type === 'text'
      && content[0].value === '本記事はアフィリエイト広告を掲載しています。'
    return <p {...props} className={isDisclosure ? 'affiliate-disclosure' : undefined}>{children}</p>
  },
  img: ({ node, src, alt, ...props }) => {
    void node
    // 購入カード用の商品画像（URL末尾に #card）。リンク内サムネの小サイズ指定を上書きして大きめに表示する
    if (typeof src === 'string' && src.endsWith('#card')) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img {...props} src={src.slice(0, -'#card'.length)} alt={alt || ''} className="product-card-img" loading="lazy" decoding="async" />
    }
    const [source, crop] = typeof src === 'string' ? src.split('#square=') : []
    const values = crop?.split(',').map(Number)
    if (source && values?.length === 5 && values.every(Number.isFinite)) {
      const [x, y, size, width, height] = values
      if (size > 0 && x >= 0 && y >= 0 && x + size <= width && y + size <= height) {
        return (
          <span
            className="square-product-photo"
            style={{
              '--photo-width': `${width / size * 100}%`,
              '--photo-height': `${height / size * 100}%`,
              '--photo-left': `${-x / size * 100}%`,
              '--photo-top': `${-y / size * 100}%`,
            } as CSSProperties}
          >
            {/* Original photo pixels are used for the requested crop. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img {...props} src={source} alt={alt || ''} width={width} height={height} loading="lazy" decoding="async" />
          </span>
        )
      }
    }
    // Preserve the existing Markdown image rendering for covers and other articles.
    // eslint-disable-next-line @next/next/no-img-element
    return <img {...props} src={src} alt={alt || ''} />
  },
  // 目次リンク用：「1. 〜」で始まるH2に #sec-1 のようなidを付ける
  h2: ({ node, children, ...props }) => {
    void node
    const text = Array.isArray(children) ? children.filter((c) => typeof c === 'string').join('') : typeof children === 'string' ? children : ''
    const m = text.match(/^(\d+)\.\s/)
    return <h2 {...props} id={m ? `sec-${m[1]}` : undefined} style={m ? { scrollMarginTop: 16 } : undefined}>{children}</h2>
  },
  table: ({ node, ...props }) => (
    <div className="table-wrapper">
      <table {...props} />
    </div>
  ),
}

// Opt-in per article and exact product image; comparison tables, illustrations,
// and all other articles retain their original Markdown rendering.
function componentsForColumn(slug: string): Components {
  const cards = (columnPurchaseData as unknown as Record<string, Record<string, ColumnPurchaseData>>)[slug]
  if (!cards) return mdComponents
  return {
    ...mdComponents,
    p: ({ node, children, ...props }) => {
      const content = node?.children
      const only = content?.length === 1 ? content[0] : undefined
      if (only?.type === 'element' && only.tagName === 'img') {
        const source = only.properties.src
        const product = typeof source === 'string' ? cards[source] : undefined
        if (product) return <ColumnPurchaseCard product={product} />
      }
      // Current pilot article has a purchase card for every product section.
      // Keep source Markdown links for link QA, but don't print them twice.
      if (slug === 'aqualabel-golden-gel-lotion-combinations' && content?.[0]?.type === 'text' && content[0].value.startsWith('🛒 購入先：')) return null
      const isDisclosure = only?.type === 'text' && only.value === '本記事はアフィリエイト広告を掲載しています。'
      return <p {...props} className={isDisclosure ? 'affiliate-disclosure' : undefined}>{children}</p>
    },
  }
}
import { getAllSlugs, getArticle, getAllArticles, resolveCta, splitBodyAtMiddleH2 } from '@/lib/articles'
import ArticleCTA from '@/components/ArticleCTA'
import ArticleAuthor from '@/components/ArticleAuthor'
import ArticleCard from '@/components/ArticleCard'
import { eyecatchOf } from '@/lib/eyecatch'
import { SITE_URL } from '@/lib/siteConfig'

export function generateStaticParams() {
  return getAllSlugs('column').map((slug) => ({ slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle('column', slug)
  if (!a) return {}
  // hero があればそれを、無ければコラム一覧と同じアイキャッチを使用
  // （openGraph をここで上書きすると app/opengraph-image.tsx の画像は引き継がれない）
  const ogImage = a.hero ?? eyecatchOf(a)
  return {
    title: `${a.title}｜コラム`,
    description: a.description || a.title,
    alternates: { canonical: `${SITE_URL}/column/${a.slug}` },
    openGraph: {
      type: 'article',
      url: `${SITE_URL}/column/${a.slug}`,
      title: a.title,
      description: a.description || a.title,
      images: ogImage ? [ogImage] : undefined,
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt || a.publishedAt,
      authors: ['ゆん（yun.skincare_）'],
      tags: a.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: a.title,
      description: a.description || a.title,
      images: ogImage ? [ogImage] : undefined,
    },
  }
}

export default async function ColumnPage({ params }: Props) {
  const { slug } = await params
  const a = getArticle('column', slug)
  if (!a) notFound()
  const articleComponents = componentsForColumn(slug)

  // 関連記事（同タグ最大3本、自分以外）
  const related = getAllArticles('column')
    .filter((x) => x.slug !== a.slug)
    .filter((x) =>
      a.tags && x.tags
        ? a.tags.some((t) => x.tags!.includes(t))
        : false,
    )
    .slice(0, 3)

  // CTA戦略を解決（mid と end が同一 target なら mid を出さない）
  const cta = resolveCta(a)
  const showMid = cta.mid !== 'none' && cta.mid !== cta.end
  const split = showMid ? splitBodyAtMiddleH2(a.body) : null

  // FAQ 構造化データ（## Q. xxx → A. xxx 形式があれば自動付与してリッチリザルト狙い）
  const faqMatches = Array.from(
    a.body.matchAll(/##\s*Q\.\s*([^\n]+)[\s\S]*?A\.\s*([^\n]+)/g),
  ).slice(0, 10)
  const faqJsonLd = faqMatches.length > 0
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqMatches.map(([, q, ans]) => ({
          '@type': 'Question',
          name: q.trim(),
          acceptedAnswer: { '@type': 'Answer', text: ans.trim() },
        })),
      }
    : null

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.description,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt || a.publishedAt,
    author: {
      '@type': 'Person',
      name: 'ゆん（yun.skincare_）',
      jobTitle: '元化粧品研究・商品企画',
      url: 'https://www.instagram.com/yun.skincare_',
    },
    publisher: {
      '@type': 'Organization',
      name: 'yun.skincare_',
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/column/${a.slug}`,
    },
    keywords: a.tags?.join(','),
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ホーム', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'コラム', item: `${SITE_URL}/column` },
      { '@type': 'ListItem', position: 3, name: a.title, item: `${SITE_URL}/column/${a.slug}` },
    ],
  }

  return (
    <div
      className="reading-detail page-shell min-h-screen"
      style={{ background: 'var(--bg-cream)' }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      {/* パンくず */}
      <nav
        className="px-5 pt-5 text-[10px]"
        style={{ color: 'var(--ink-mute)', letterSpacing: '0.04em' }}
        aria-label="パンくず"
      >
        <Link href="/" className="hover:opacity-70">ホーム</Link>
        <span className="mx-2">/</span>
        <Link href="/column" className="hover:opacity-70">コラム</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--ink)' }}>記事</span>
      </nav>

      {/* 記事ヘッダ */}
      <header className="px-6 pt-10 pb-7 text-center">
        <span
          className="inline-block px-3 py-1 mb-5"
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'normal',
            fontWeight: 400,
            fontSize: 13,
            letterSpacing: '0.04em',
            color: 'var(--gold-deep)',
            border: '1px solid var(--gold)',
            textTransform: 'uppercase',
            borderRadius: 8,
          }}
        >
          Column
        </span>

        <h1
          className="mx-auto mb-5"
          style={{
            fontFamily: 'var(--font-jp)',
            fontWeight: 500,
            fontSize: 'clamp(20px, 5.4vw, 28px)',
            lineHeight: 1.6,
            letterSpacing: '0.06em',
            color: 'var(--ink)',
            overflowWrap: 'anywhere',
            maxWidth: '32ch',
          }}
        >
          {a.title}
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 400,
            fontSize: 13,
            letterSpacing: '0.04em',
            color: 'var(--ink-mute)',
          }}
        >
          {a.publishedAt}
        </p>

        {a.description && (
          <p
            className="mx-auto mt-7"
            style={{
              fontFamily: 'var(--font-jp-alt)',
              fontWeight: 400,
              fontSize: 13,
              lineHeight: 1.95,
              letterSpacing: '0.06em',
              color: 'var(--ink-soft)',
              maxWidth: '32ch',
            }}
          >
            {a.description}
          </p>
        )}
      </header>

      {/* 記事本文（mid CTA を H2 中盤で挟む） */}
      {split ? (
        <>
          <article
            className="px-6 pb-4 prose-yun"
            style={{ fontFamily: 'var(--font-jp)', color: 'var(--ink)' }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={articleComponents}>{split.before}</ReactMarkdown>
          </article>
          <ArticleCTA variant="mid" target={cta.mid} />
          <article
            className="px-6 pb-8 prose-yun"
            style={{ fontFamily: 'var(--font-jp)', color: 'var(--ink)' }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={articleComponents}>{split.after}</ReactMarkdown>
          </article>
        </>
      ) : (
        <article
          className="px-6 pb-8 prose-yun"
          style={{ fontFamily: 'var(--font-jp)', color: 'var(--ink)' }}
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={articleComponents}>{a.body}</ReactMarkdown>
        </article>
      )}

      {/* 監修者（E-E-A-T 強化） */}
      <ArticleAuthor />

      {/* 末尾CTA */}
      <ArticleCTA variant="end" target={cta.end} />

      {/* タグ */}
      {a.tags && a.tags.length > 0 && (
        <div className="px-6 pb-8 flex flex-wrap gap-2 justify-center">
          {a.tags.map((t) => (
            <span
              key={t}
              style={{
                fontFamily: 'var(--font-sans)',
                fontWeight: 400,
                fontSize: 13,
                letterSpacing: '0.04em',
                color: 'var(--ink-mute)',
                border: '1px solid var(--line)',
                padding: '3px 10px',
              }}
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* 関連記事 */}
      {related.length > 0 && (
        <section className="px-5 pb-12">
          <div className="flex flex-col items-center gap-2 mb-6">
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'normal',
                fontWeight: 400,
                fontSize: 13,
                letterSpacing: '0.04em',
                color: 'var(--gold-deep)',
                textTransform: 'uppercase',
              }}
            >
              Related
            </span>
            <span
              style={{ width: 1, height: 24, background: 'var(--gold)' }}
              aria-hidden
            />
          </div>
          <div className="space-y-3 max-w-md mx-auto">
            {related.map((r) => (
              <ArticleCard key={r.slug} article={r} />
            ))}
          </div>
        </section>
      )}

      {/* フッター */}
      <footer className="px-5 py-10 text-center" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <Link
          href="/column"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
          style={{
            fontFamily: 'var(--font-sans)',
            fontWeight: 400,
            fontSize: 13,
            letterSpacing: '0.04em',
            color: 'var(--ink-mute)',
            textTransform: 'uppercase',
          }}
        >
          ← Back to Column List
        </Link>
      </footer>
    </div>
  )
}

// 予約公開（articles.ts の publishAt）を反映するため10分ごとに再生成
export const revalidate = 600
