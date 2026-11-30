'use client'

// スクロールに合わせて .yd-rv をふわっと出す。
// 読み込み時点で画面より下にある要素だけを一旦隠すので、JavaScript が動かなくても内容は消えない。
import { useEffect } from 'react'

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const targets = Array.from(document.querySelectorAll<HTMLElement>('.yd-rv:not([data-rv])'))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // 一気にスクロールして通り過ぎた要素も表示する
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          ;(entry.target as HTMLElement).dataset.rv = 'in'
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' },
    )

    for (const element of targets) {
      if (element.getBoundingClientRect().top < window.innerHeight - 40) continue
      element.dataset.rv = 'wait'
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      for (const element of targets) {
        if (element.dataset.rv === 'wait') delete element.dataset.rv
      }
    }
  }, [])

  return null
}
