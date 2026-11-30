'use client'

// 以前トップにあった商品一覧への #リンクは、商品ページへ送る（# はサーバーのリダイレクトに届かないため）。
import { useEffect } from 'react'

const MOVED: Record<string, string> = {
  '#products': '/products',
  '#product-list': '/products#product-list',
  '#guide-ranking-heading': '/products#guide-ranking-heading',
}

export default function LegacyHashRedirect() {
  useEffect(() => {
    const to = MOVED[window.location.hash]
    if (to) window.location.replace(to)
  }, [])
  return null
}
