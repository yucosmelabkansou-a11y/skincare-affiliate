'use client'

// 診断フローの共通部品（肌診断8問・毛穴診断16問）。画面遷移と進捗の型はモックの「診断の流れ」。
// 選択 → 色が付いたまま420ms → 進捗が伸び始め、質問が260msで消える → 次の質問が現れる
import { useEffect, useRef, useState } from 'react'

const PICK_MS = 420
const FADE_MS = 260
// 画面を開いた直後、バーが0から伸びるまでの間
const FIRST_FILL_MS = 150

type Phase = 'idle' | 'picked' | 'fading'

export function useQuizTransition() {
  const [phase, setPhase] = useState<Phase>('idle')
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  // state の反映を待たずに二重タップを止める
  const busy = useRef(false)

  useEffect(() => () => clearTimeout(timer.current), [])

  const schedule = (task: () => void, delay: number) => {
    clearTimeout(timer.current)
    timer.current = setTimeout(task, delay)
  }

  return {
    phase,
    isBusy: () => busy.current,
    /** 選んだ色を見せてから次の処理へ */
    pick(next: () => void) {
      busy.current = true
      setPhase('picked')
      schedule(next, PICK_MS)
    },
    /** 今の質問を消して、swap で差し替えてから現す */
    fade(swap: () => void) {
      busy.current = true
      setPhase('fading')
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      schedule(() => {
        swap()
        busy.current = false
        setPhase('idle')
      }, reduce ? 0 : FADE_MS)
    },
    cancel() {
      clearTimeout(timer.current)
      busy.current = false
      setPhase('idle')
    },
  }
}

type Props = {
  /** 進捗表示の「何問目」（1始まり）。次の質問が現れる少し前に進む */
  number: number
  total: number
  stepLabel: string
  question: string
  sub?: string
  options: string[]
  selected: number | undefined
  phase: Phase
  onSelect: (index: number) => void
}

export default function QuizCard({ number, total, stepLabel, question, sub, options, selected, phase, onSelect }: Props) {
  const [filled, setFilled] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setFilled(true), FIRST_FILL_MS)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="yd-quiz-card yd-load">
      <div className="yd-quiz-top">
        <p className="yd-q-count">QUESTION <strong>{number}</strong> / {total}</p>
        <p className="yd-q-step">{stepLabel}</p>
      </div>
      <div className="yd-progress" role="progressbar" aria-label="診断の進み具合" aria-valuemin={0} aria-valuemax={total} aria-valuenow={number}>
        <div className="yd-progress-bar" style={{ '--p': filled ? number / total : 0 } as React.CSSProperties} />
      </div>

      <div className={phase === 'fading' ? 'yd-quiz-fading' : undefined} aria-live="polite">
        <h1 className="yd-title yd-quiz-q">{question}</h1>
        {sub && <p className="yd-quiz-sub">{sub}</p>}
        <div className="yd-quiz-opts">
          {options.map((label, index) => (
            <button
              // 質問ごとに作り直し、前の質問の押した状態を持ち越さない
              key={`${question}-${index}`}
              type="button"
              className="yd-quiz-opt"
              aria-pressed={selected === index}
              disabled={phase !== 'idle'}
              onClick={() => onSelect(index)}
            >
              <span className="yd-dot" aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
