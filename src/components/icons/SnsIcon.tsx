// フッターの公式SNSアイコン。色は文字色をそのまま使う。
import type { SNS_LINKS } from '@/lib/siteConfig'

export default function SnsIcon({ id }: { id: (typeof SNS_LINKS)[number]['id'] }) {
  const common = { width: 24, height: 24, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false } as const

  if (id === 'instagram') {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (id === 'youtube') {
    return (
      <svg {...common} fill="currentColor">
        <path fillRule="evenodd" d="M5.6 5.2C7.200 5 9.4 4.900 12 4.900s4.8.100 6.400.300c1.7.200 2.900 1.400 3.100 3.100.150 1.100.250 2.300.250 3.700s-.100 2.600-.250 3.700c-.200 1.700-1.400 2.900-3.100 3.100-1.600.200-3.8.300-6.400.300s-4.8-.100-6.400-.300c-1.7-.200-2.9-1.4-3.1-3.1C2.350 14.6 2.250 13.4 2.250 12s.1-2.6.25-3.7c.2-1.7 1.4-2.9 3.1-3.1ZM10 8.7v6.600l5.700-3.300Z" />
      </svg>
    )
  }
  // note はロゴの文字をそのままアイコンにする
  return (
    <svg width="32" height="24" viewBox="0 0 32 24" aria-hidden="true" focusable="false">
      <text x="16" y="16.5" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="700" fontFamily="Helvetica, Arial, sans-serif">note</text>
    </svg>
  )
}
