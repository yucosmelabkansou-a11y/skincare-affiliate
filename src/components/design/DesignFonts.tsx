'use client'

// モックと同じ Google Fonts の2書体を、このデザインのページだけで読み込む。
// next/font の自前配信は使わない：和文は数百ファイルに分割され、Vercel のリクエストが増えるため
// （2026-06 に削減した経緯あり）。描画を止めないよう、表示後に読み込んで差し替える。
import { useEffect } from 'react'

const HREF =
  'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700&display=swap'

export default function DesignFonts() {
  useEffect(() => {
    if (document.querySelector(`link[href="${HREF}"]`)) return
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = HREF
    document.head.appendChild(link)
  }, [])

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    </>
  )
}
