'use client'

// 表紙アーチの中で、ゆんの選定アイテムが順番に切り替わる（トップページモック・メディア型を移植）。
// ホバー中は止め、「動きを減らす」設定では自動で切り替えない。
import { useEffect, useRef, useState } from 'react'
import styles from './DoorShuffle.module.css'

const INTERVAL_MS = 2400
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

export type DoorItem = {
  tone: 'pink' | 'teal' | 'cream' | 'rose'
  tag: string
  lines: [string, string]
  note: string
}

export default function DoorShuffle({ items }: { items: DoorItem[] }) {
  const [current, setCurrent] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (items.length < 2) return
    // 浮いている小カードに重ねた時も止まるように、コラージュ全体で受ける
    const area = root.current?.closest<HTMLElement>('.yd-collage') ?? root.current
    const motion = window.matchMedia(REDUCED_MOTION)
    let timer: ReturnType<typeof setInterval> | undefined
    let hovering = area?.matches(':hover') ?? false

    const sync = () => {
      clearInterval(timer)
      if (hovering || motion.matches) return
      timer = setInterval(() => setCurrent((index) => (index + 1) % items.length), INTERVAL_MS)
    }
    const pause = () => { hovering = true; sync() }
    const resume = () => { hovering = false; sync() }

    area?.addEventListener('mouseenter', pause)
    area?.addEventListener('mouseleave', resume)
    motion.addEventListener('change', sync)
    sync()

    return () => {
      clearInterval(timer)
      area?.removeEventListener('mouseenter', pause)
      area?.removeEventListener('mouseleave', resume)
      motion.removeEventListener('change', sync)
    }
  }, [items.length])

  return (
    <div ref={root} className={styles.door}>
      {items.map((item, index) => (
        <div
          key={item.tag}
          className={`${styles.slide} ${styles[item.tone]}${index === current ? ` ${styles.active}` : ''}`}
          data-active={index === current}
        >
          <span className={styles.tag}>{item.tag}</span>
          <Bottle tone={item.tone} />
          <span className={styles.name}>{item.lines[0]}<br />{item.lines[1]}</span>
          <span className={styles.note}>{item.note}</span>
        </div>
      ))}
      <span className={styles.seam} />
      <span className={styles.knob} />
      <span className={styles.dots}>
        {items.map((item, index) => (
          <span key={item.tag} className={index === current ? styles.dotActive : undefined} />
        ))}
      </span>
      <span className={styles.badge}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 3h5v5" /><path d="M4 20 21 3" /><path d="M21 16v5h-5" /><path d="m15 15 6 6" /><path d="M4 4l5 5" />
        </svg>
        YUN&apos;S SELECTION
      </span>
    </div>
  )
}

// アイテムの形のイラスト（実物の写真ではない）
function Bottle({ tone }: { tone: DoorItem['tone'] }) {
  if (tone === 'pink') {
    return (
      <svg width="46" height="62" viewBox="0 0 46 62" aria-hidden="true">
        <rect x="15" y="4" width="16" height="10" rx="2" fill="#c08d85" />
        <rect x="9" y="14" width="28" height="44" rx="7" fill="#fdf8f4" stroke="#c08d85" strokeWidth="1.6" />
        <rect x="15" y="26" width="16" height="14" rx="2" fill="#eedcda" />
      </svg>
    )
  }
  if (tone === 'cream') {
    return (
      <svg width="46" height="62" viewBox="0 0 46 62" aria-hidden="true">
        <path d="M23 12V6h10" fill="none" stroke="#a98f56" strokeWidth="3" strokeLinecap="round" />
        <rect x="17" y="10" width="12" height="7" rx="2" fill="#a98f56" />
        <rect x="10" y="17" width="26" height="41" rx="7" fill="#fffdf6" stroke="#a98f56" strokeWidth="1.6" />
        <rect x="16" y="29" width="14" height="14" rx="2" fill="#eadfc6" />
      </svg>
    )
  }
  const jar = tone === 'teal'
    ? { body: '#fdfefe', line: '#5f8b90', lid: '#b7d6da' }
    : { body: '#fffaf6', line: '#b0766c', lid: '#e3c2bb' }
  return (
    <svg width="58" height="48" viewBox="0 0 58 48" aria-hidden="true">
      <rect x="6" y="14" width="46" height="28" rx="9" fill={jar.body} stroke={jar.line} strokeWidth="1.6" />
      <rect x="10" y="6" width="38" height="10" rx="5" fill={jar.lid} />
    </svg>
  )
}
