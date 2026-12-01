import EditorialHero from '@/components/EditorialHero'
import HomeColumns from '@/components/HomeColumns'
import HomeEntries from '@/components/HomeEntries'
import HomeSearch from '@/components/HomeSearch'
import AboutYun from '@/components/AboutYun'
import FaqSection from '@/components/FaqSection'
import InstagramPosts from '@/components/InstagramPosts'
import LegacyHashRedirect from '@/components/LegacyHashRedirect'
import ScrollReveal from '@/components/design/ScrollReveal'
import { SITE_URL, SITE_DESCRIPTION, SNS_LINKS } from '@/lib/siteConfig'

export default function Home() {
  // 構造化データ（JSON-LD）— 検索結果リッチ表示用
  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'yun.skincare_',
    alternateName: 'ゆんのスキンケアまとめ',
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'ja-JP',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  }

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'ゆん',
    alternateName: 'yun.skincare_',
    url: SITE_URL,
    jobTitle: '元化粧品研究・商品企画／スキンケアインフルエンサー',
    description:
      '29年間、毎日ノーファンデ。現在は化粧品の企画開発を支援する会社を経営。元化粧品研究・商品企画としての知見を活かし、本当に使ってよかったスキンケアアイテムを発信。Instagramフォロワー6万人超え。',
    sameAs: SNS_LINKS.map((sns) => sns.href),
  }

  return (
    <div className="home-page page-shell yd-surface yd-type">
      <ScrollReveal />
      <LegacyHashRedirect />
      {/* JSON-LD 構造化データ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* ヒーロー：肌診断への入口を主役にする */}
      <EditorialHero />

      {/* 肌診断の直後に、目的別の入口を置く */}
      <HomeEntries />
      <HomeColumns />
      <HomeSearch />

      <AboutYun />
      <FaqSection />
      <InstagramPosts />
    </div>
  )
}

// 予約公開（articles.ts の publishAt）を反映するため10分ごとに再生成
export const revalidate = 600
