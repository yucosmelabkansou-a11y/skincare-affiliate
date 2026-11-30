'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import { sendGAEvent } from '@next/third-parties/google'
import Link from 'next/link'
import { questions, calculateResult, getSecondaryTendency, type Answers, type Question } from '@/lib/diagnosis'
import DesignFonts from '@/components/design/DesignFonts'
import QuizCard, { useQuizTransition } from '@/components/design/QuizCard'

const STORAGE_KEY = 'yun_skincare_diagnosis_answers'

// 進捗の横に出す見出し（表示専用。質問内容と判定ロジックは変えない）
const STEP_LABELS: Record<Question['category'], string> = {
  concern: '肌悩みについて',
  scene: '気になる場面について',
  skinType: '素肌の状態について',
  barrier: '肌の反応について',
  season: 'ゆらぎやすい時期について',
  aging: '年齢サインについて',
  routine: 'お手入れについて',
  lifestyle: '生活習慣について',
}

const subscribeToHydration = () => () => {}
const getClientReady = () => true
const getServerReady = () => false

function readSavedAnswers(): Answers {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // 保存データを読めない場合も、これまでどおり空の回答から開始。
  }
  return []
}

export default function QuizPage() {
  const hydrated = useSyncExternalStore(subscribeToHydration, getClientReady, getServerReady)
  if (!hydrated) {
    return (
      <div className="yd-surface max-w-2xl mx-auto min-h-screen flex items-center justify-center">
        <div className="text-sm text-[#6C757D]">準備中…</div>
      </div>
    )
  }
  return <QuizQuestions />
}

// ブラウザでのみマウントし、保存済み回答をstateの初期値として復元する。
function QuizQuestions() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [progressIndex, setProgressIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>(readSavedAnswers)
  const transition = useQuizTransition()

  useEffect(() => {
    sendGAEvent('event', 'diagnosis_start', {
      question_count: questions.length,
    })
  }, [])

  // 回答を保存
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
    } catch {
      // ignore
    }
  }, [answers])

  const currentQuestion = questions[currentIndex]

  const finish = (finalAnswers: Answers) => {
    // 結果計算してページ遷移
    const result = calculateResult(finalAnswers)
    const params = new URLSearchParams()
    if (result.concern) params.set('concern', result.concern)
    const secondary = getSecondaryTendency(result)
    if (secondary) {
      params.set('secondary', secondary.type)
      params.set('relation', secondary.tied ? 'tied' : 'close')
    }
    const query = params.toString()
    sendGAEvent('event', 'diagnosis_complete', {
      skin_type: result.primaryType,
      concern: result.concern ?? 'none',
      question_count: questions.length,
    })
    router.push(`/diagnosis/result/${result.primaryType}${query ? `?${query}` : ''}`)
  }

  const moveTo = (index: number) => {
    setProgressIndex(index)
    transition.fade(() => setCurrentIndex(index))
  }

  const handleSelect = (optionIndex: number) => {
    if (transition.isBusy()) return
    const newAnswers = [...answers]
    newAnswers[currentIndex] = optionIndex
    setAnswers(newAnswers)

    transition.pick(() => {
      if (currentIndex < questions.length - 1) moveTo(currentIndex + 1)
      else finish(newAnswers)
    })
  }

  const handleBack = () => {
    if (currentIndex > 0 && !transition.isBusy()) moveTo(currentIndex - 1)
  }

  const handleReset = () => {
    if (confirm('診断を最初からやり直しますか？')) {
      transition.cancel()
      setAnswers([])
      setCurrentIndex(0)
      setProgressIndex(0)
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        // ignore
      }
    }
  }

  return (
    <div className="yd-surface yd-type yd-wrap yd-quiz-page min-h-screen">
      <DesignFonts />

      <div className="yd-quiz-bar">
        <Link href="/diagnosis">← トップへ</Link>
        <button type="button" onClick={handleReset}>最初からやり直す</button>
      </div>

      <QuizCard
        number={progressIndex + 1}
        total={questions.length}
        stepLabel={STEP_LABELS[currentQuestion.category]}
        question={currentQuestion.text}
        sub={currentQuestion.subtext}
        options={currentQuestion.options.map((option) => option.label)}
        selected={answers[currentIndex]}
        phase={transition.phase}
        onSelect={handleSelect}
      />

      {/* 戻るボタン */}
      {currentIndex > 0 && (
        <div className="yd-quiz-back">
          <button type="button" className="yd-ghost-btn" onClick={handleBack}>
            ← 前の質問に戻る
          </button>
        </div>
      )}
    </div>
  )
}
