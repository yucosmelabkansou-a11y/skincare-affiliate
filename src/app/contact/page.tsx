// お問い合わせ。メールアドレスは載せず、InstagramのDMで受け付ける。
import type { Metadata } from 'next'
import Link from 'next/link'
import DesignFonts from '@/components/design/DesignFonts'
import { SITE_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '@/lib/siteConfig'
import styles from './contact.module.css'

const DESCRIPTION = 'お仕事のご依頼・タイアップのご相談と、読者の方からのご質問の受付窓口です。'

export const metadata: Metadata = {
  title: 'お問い合わせ',
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/contact` },
  openGraph: { type: 'website', url: `${SITE_URL}/contact`, title: 'お問い合わせ｜yun.skincare_', description: DESCRIPTION },
}

const CARDS = [
  { id: 'business', tone: styles.pink, title: 'お仕事のご依頼・タイアップのご相談', text: '企業・ブランドのご担当者様は、InstagramのDMからお送りください。会社名、ご担当者名、ご相談の内容を添えてください。' },
  { id: 'readers', tone: styles.teal, title: '読者の方からのご質問', text: 'スキンケアやサイトについてのご質問も、InstagramのDMで受け付けています。' },
] as const

export default function ContactPage() {
  return (
    <div className="page-shell yd-surface">
      <DesignFonts />
      <nav className="px-5 pt-5 text-[12px]" style={{ color: 'var(--ink-mute)' }} aria-label="パンくず">
        <Link href="/" className="hover:opacity-70">ホーム</Link>
        <span className="mx-2">/</span>
        <span style={{ color: 'var(--ink)' }}>お問い合わせ</span>
      </nav>

      <div className={`yd-type ${styles.body}`}>
        <h1 className="yd-title">お問い合わせ</h1>
        {CARDS.map((card) => (
          <section key={card.id} className={`${styles.card} ${card.tone}`} aria-labelledby={`contact-${card.id}`}>
            <h2 id={`contact-${card.id}`} className="yd-title">{card.title}</h2>
            <p>{card.text}</p>
          </section>
        ))}
        <a className="yd-cta" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Instagramを開く <span className="yd-cta-arrow" aria-hidden="true">→</span>
        </a>
        <p className={styles.note}>{INSTAGRAM_HANDLE} のプロフィールにある「メッセージ」からお送りください。</p>
      </div>
    </div>
  )
}
