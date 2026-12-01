import Head from 'next/head'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { SITE_URL } from '@/lib/siteConfig'
import { finderPath, routinePath, reviewPath } from './catalog'

const tabs = [
  { path: finderPath, label: 'Routine finder' },
  { path: routinePath, label: 'Routine' },
  { path: reviewPath, label: 'Transino review' },
]

export function Shell({path, title, description, children}: {
  path: string; title: string; description: string; children: ReactNode
}) {
  const url = new URL(path, SITE_URL).href
  return <div className="global-site" lang="en">
    <Head>
      <title>{title} | Yun’s Japanese Skincare</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
    </Head>
    <header className="site-head"><div className="wrap">
      <Link className="wordmark" href={finderPath}>Yun<small>Japanese Skincare — Global</small></Link>
      <nav className="page-tabs" aria-label="Pages">{tabs.map(tab =>
        <Link key={tab.path} href={tab.path} aria-current={path === tab.path ? 'page' : undefined}>{tab.label}</Link>
      )}</nav>
      <nav className="lang-switch" aria-label="Language">
        <Link href="/" lang="ja" hrefLang="ja">日本語</Link><Link href={finderPath} hrefLang="en" aria-current="true">Global</Link>
      </nav>
    </div></header>
    <main className="view">{children}</main>
    <footer className="site-foot"><div className="wrap"><p><strong>Yun — Japanese Skincare</strong> · Prices and availability reflect the dates shown. I may earn a commission through affiliate links or my YesStyle Rewards Code YUNJP29.</p></div></footer>
  </div>
}

export function Ruler() {
  return <><div className="ruler" aria-hidden="true">{Array.from({length: 24}, (_, i) => <i key={i} />)}</div><div className="ruler-line" aria-hidden="true" /></>
}
