import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import PoreDiagnosisClient from './PoreDiagnosisClient'

export const metadata: Metadata = {
  title: '毛穴タイプ診断｜元化粧品研究・商品企画監修・あなたの毛穴の原因を特定',
  description:
    '元化粧品研究・商品企画・29年ノーファンデのゆん監修。16問・約3分であなたの毛穴タイプを判定。開き・詰まり・黒ずみ・たるみ・乾燥・メラニン・産毛の7タイプから診断し、タイプ別おすすめアイテムをご提案します。',
  alternates: {
    canonical: `${SITE_URL}/pore-diagnosis`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/pore-diagnosis`,
    title: '毛穴タイプ診断｜3分でわかる、あなたの毛穴の原因｜yun.skincare_',
    description:
      '16問の診断で毛穴タイプを特定。開き・詰まり・黒ずみ・たるみ・乾燥など原因別ケアがわかります。',
    // OGP画像は app/opengraph-image.tsx で自動付与
  },
}

export default function PoreDiagnosisPage() {
  return (
    <div
      className="pore-shell yd-surface min-h-screen relative"
      style={{ background: 'var(--bg-cream)' }}
    >
      {/* 背景グラデ */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'var(--bg-cream)',
        }}
        aria-hidden
      />

      {/* パンくず */}
      <nav
        className="px-5 pt-5 text-[10px]"
        style={{ color: 'var(--ink-mute)', letterSpacing: '0.2em' }}
        aria-label="パンくず"
      >
        <Link href="/" className="hover:opacity-70 transition-opacity">ホーム</Link>
        <span className="mx-2">/</span>
        <Link href="/diagnosis" className="hover:opacity-70 transition-opacity">診断</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--ink)' }}>毛穴タイプ診断</span>
      </nav>

      <PoreDiagnosisClient />
    </div>
  )
}
