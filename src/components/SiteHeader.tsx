'use client'

import Link from 'next/link'
import { useRef } from 'react'

const links = [
  ['/diagnosis', '肌診断'],
  ['/products', '商品を探す'],
  ['/column', 'コラム'],
  ['/qa', 'Q&A'],
  ['/contact', 'お問い合わせ'],
] as const

export default function SiteHeader() {
  const menu = useRef<HTMLDetailsElement>(null)
  return (
    <>
      <a className="skip-link" href="#page-content">本文へ進む</a>
      <header className="site-header">
        <div className="header-inner">
          <Link className="site-logo" href="/" aria-label="yun.skincare_ ホーム">yun.skincare_</Link>
          <nav className="desktop-nav" aria-label="メインナビゲーション">
            {links.filter(([href]) => href !== '/contact').map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <nav className="edition-switch" aria-label="言語切り替え">
            <span lang="ja">日本語</span>
            <span aria-hidden="true">/</span>
            <Link href="/global" hrefLang="en" lang="en">Global</Link>
          </nav>
          <Link className="header-contact" href="/contact" aria-label="お問い合わせ（お仕事のご相談）">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3.5 7 8.5 6 8.5-6" />
            </svg>
          </Link>
          <Link className="header-cta" href="/diagnosis">肌診断を受ける <span aria-hidden>→</span></Link>
          <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
            if (event.key === 'Escape' && menu.current) {
              menu.current.open = false
              menu.current.querySelector('summary')?.focus()
            }
          }}>
            <summary aria-label="メニュー"><span /><span /><span /></summary>
            <nav aria-label="モバイルナビゲーション">
              {links.map(([href, label]) => <Link key={href} href={href} onClick={() => { if (menu.current) menu.current.open = false }}>{label}<span aria-hidden>→</span></Link>)}
            </nav>
          </details>
        </div>
      </header>
    </>
  )
}
