import Head from 'next/head'
import Link from 'next/link'
import { SITE_URL } from '@/lib/siteConfig'

export default function ComingSoon() {
  return (
    <div className="global-site">
      <Head>
        <title>Coming soon | Yun’s Japanese Skincare</title>
        <meta name="description" content="Yun’s English skincare guide is coming soon." />
        <meta name="robots" content="noindex, follow" />
        <link rel="canonical" href={new URL('/global', SITE_URL).href} />
      </Head>
      <main className="global-notice wrap hero">
        <div>
          <p className="wordmark">Yun<small>Japanese Skincare — Global</small></p>
          <h1 className="rise">Coming <em>soon</em></h1>
          <div className="ruler-line" aria-hidden="true" />
          <p className="lede">The English edition of Yun’s skincare guide is on its way.</p>
          <Link href="/" hrefLang="ja">Visit the Japanese site <span aria-hidden="true">→</span></Link>
        </div>
      </main>
    </div>
  )
}
