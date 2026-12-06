'use client'

// 全ページ共通のフッター：サイト内の案内・各SNS・掲載に関する注記。
// 詳しいプロフィールはトップの About Yun にまとめ、ここは1文だけにする。
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SNS_LINKS } from '@/lib/siteConfig'
import SnsIcon from './icons/SnsIcon'
import styles from './SiteFooter.module.css'

const PAGES = [
  ['/diagnosis', '肌診断'],
  ['/pore-diagnosis', '毛穴診断'],
  ['/column', 'コラム'],
  ['/qa', 'Q&A'],
  ['/products', '商品を探す'],
  ['/#about', 'ゆんについて'],
  ['/contact', 'お問い合わせ'],
  ['/privacy', 'プライバシーポリシー'],
] as const

export default function SiteFooter() {
  // 診断の設問中は、回答の邪魔にならないよう出さない
  if (usePathname() === '/diagnosis/quiz') return null

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.brand}>yun.skincare_</p>
          <p className={styles.profile}>元化粧品研究・商品企画のゆんが、成分と処方から選ぶスキンケアを紹介するサイトです。</p>
        </div>

        <nav aria-labelledby="footer-pages">
          <p id="footer-pages" className={styles.label}>サイト内のページ</p>
          <ul className={styles.pages}>
            {PAGES.map(([href, label]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-sns">
          <p id="footer-sns" className={styles.label}>公式SNS</p>
          <ul className={styles.sns}>
            {SNS_LINKS.map((sns) => (
              <li key={sns.href}>
                <a href={sns.href} target="_blank" rel="me noopener noreferrer" aria-label={sns.label} title={sns.label}>
                  <SnsIcon id={sns.id} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.notes}>
          <p>※本サイトは Amazon.co.jp および 楽天市場 のアフィリエイトプログラムに参加しています。掲載商品の効果効能には個人差があり、医薬品的な効能を保証するものではありません。</p>
          <p>© 2026 yun.skincare_</p>
        </div>
      </div>
    </footer>
  )
}
