import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'
import CoverCollage from '@/components/design/CoverCollage'
import DesignFonts from '@/components/design/DesignFonts'
import ScrollReveal from '@/components/design/ScrollReveal'
import DiagnosisPrivacyNote from '@/components/DiagnosisPrivacyNote'

export const metadata: Metadata = {
  title: '肌診断｜元化粧品研究・商品企画監修・あなたの肌タイプを2分で判定',
  description:
    '元化粧品研究・商品企画・29年ノーファンデのゆん監修。8問・約2分であなたの肌タイプを判定。水分・油分・バリア・ハリ・バランスを五角形グラフで可視化し、今日から取り入れたい成分とケアを提案します。',
  alternates: {
    canonical: `${SITE_URL}/diagnosis`,
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/diagnosis`,
    title: '肌診断｜2分でわかる、あなたの肌タイプ｜yun.skincare_',
    description:
      '8問の診断であなたの肌タイプを判定。五角形グラフで肌の状態を可視化し、今日からできる改善案とおすすめ成分を提案。',
    // OGP画像は app/opengraph-image.tsx で自動付与
  },
}

const CREDITS = [
  '元化粧品研究・商品企画',
  '29年間、毎日ノーファンデ',
  'Instagramフォロワー6万人超え',
]

const step = (d: number) => ({ '--d': d }) as React.CSSProperties

export default function DiagnosisStartPage() {
  return (
    <div className="yd-surface yd-type">
      <DesignFonts />
      <ScrollReveal />

      {/* パンくず */}
      <nav
        className="yd-wrap pt-4 text-[11px]"
        style={{ color: 'var(--yd-muted)', letterSpacing: '0.04em' }}
        aria-label="パンくず"
      >
        <Link href="/" className="hover:opacity-70 transition-opacity">ホーム</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--yd-ink)' }}>肌診断</span>
      </nav>

      {/* ============ 表紙 ============ */}
      <header className="yd-hero yd-wrap">
        <p className="yd-hero-eyebrow yd-load" style={step(0)}>元化粧品研究・商品企画が作った肌診断</p>
        <h1 className="yd-title yd-load" style={step(1)}>
          まずは自分の肌を、
          <br />
          <span className="yd-accent">知ること</span>から。
        </h1>
        <p className="yd-hero-lead yd-load" style={step(2)}>
          8つの質問に答えるだけで、今の肌の状態と、あなたに合うアイテムの方向性がわかります。元化粧品OEMの研究開発・企画の視点で作りました。
        </p>

        <CoverCollage />

        <div className="yd-cta-area yd-load" style={step(4)}>
          <Link className="yd-cta" href="/diagnosis/quiz">
            診断をはじめる <span className="yd-cta-arrow" aria-hidden="true">→</span>
          </Link>
          <p className="yd-cta-meta">全8問・約1分／登録不要</p>
          <p className="yd-lock-note">
            <LockIcon />
            回答はこの端末の中だけに保存されます
          </p>
          <DiagnosisPrivacyNote className="yd-privacy-full" />

          <div className="yd-sub-link">
            <Link className="yd-ghost-btn" href="/pore-diagnosis">毛穴タイプ診断はこちら →</Link>
          </div>

          {/* 監修クレジット */}
          <ul className="yd-credits">
            {CREDITS.map((label) => <li key={label}>{label}</li>)}
          </ul>
          <p className="yd-credits-note">ゆんが知識や経験、フォロワーさんの声をもとに監修しています。</p>
        </div>
      </header>

      {/* ============ 診断でわかること ============ */}
      <section className="yd-block yd-wrap" aria-labelledby="about-title">
        <div className="yd-sec-head yd-rv">
          <p className="yd-sec-eyebrow">ABOUT</p>
          <h2 id="about-title" className="yd-title">診断でわかること</h2>
          <p>なんとなく選ぶのをやめるために。まずは「今の自分の肌」を言葉にするところから始めます。</p>
        </div>
        <div className="yd-about-grid">
          <article className="yd-about-card yd-rv" style={step(0)}>
            <div className="yd-swatch yd-swatch-pink" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#a06a62" strokeWidth="1.8" strokeLinecap="round"><path d="M12 3c3.5 4.2 6 7.6 6 10.5a6 6 0 1 1-12 0C6 10.6 8.5 7.2 12 3z" /></svg>
            </div>
            <p className="yd-about-num">01</p>
            <h3 className="yd-title">肌タイプ</h3>
            <p>乾燥肌・脂性肌・混合肌・敏感寄りなど、水分と皮脂のバランスから見た、あなたの肌の土台がわかります。</p>
          </article>
          <article className="yd-about-card yd-rv" style={step(1)}>
            <div className="yd-swatch yd-swatch-teal" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#4f7a7e" strokeWidth="1.8" strokeLinecap="round"><path d="M4 14a8 8 0 1 1 16 0" /><path d="M12 14l4-4" /><circle cx="12" cy="14" r="1.4" fill="#4f7a7e" /></svg>
            </div>
            <p className="yd-about-num">02</p>
            <h3 className="yd-title">今の肌状態</h3>
            <p>つっぱり感、テカリ、ゆらぎやすさなど、季節や生活で変わる「今」のコンディションを整理します。</p>
          </article>
          <article className="yd-about-card yd-rv" style={step(2)}>
            <div className="yd-swatch yd-swatch-mix" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#6d6257" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M10 3v5.5L4.8 18a2.4 2.4 0 0 0 2.1 3.5h10.2a2.4 2.4 0 0 0 2.1-3.5L14 8.5V3" /><path d="M7.5 15h9" /></svg>
            </div>
            <p className="yd-about-num">03</p>
            <h3 className="yd-title">合うアイテムの方向性</h3>
            <p>保湿の重さ、注目したい成分、避けたい使用感など、次に選ぶアイテムの「方向性」が見えてきます。</p>
          </article>
        </div>

        {/* 注意書き */}
        <p className="yd-notes yd-rv">
          ※本診断は医療的な診断ではなく、セルフケアの参考情報です。具体的な皮膚の症状・治療が必要な場合は皮膚科専門医にご相談ください。
        </p>
      </section>

      <footer className="yd-footer yd-wrap">
        <p className="yd-footer-name">YUN SKIN CARE</p>
        <p>yun-skin-care.com 肌診断</p>
      </footer>
    </div>
  )
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </svg>
  )
}
