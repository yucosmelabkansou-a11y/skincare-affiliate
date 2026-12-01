'use client'

import { useState, useMemo, useEffect, useRef, useSyncExternalStore } from 'react'
import { sendGAEvent } from '@next/third-parties/google'
import { Product } from '@/types/product'
import {
  STEPS, CONCERNS, PRICE_BANDS, SORTS, DEFAULT_CRITERIA,
  filterProducts, hasActiveFilter, criteriaFromLink, parseSavedCriteria,
  type Criteria, type ConcernId, type PriceId, type SortId, type StepId,
} from '@/lib/categories'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'

type Props = {
  products: Product[]
}

// 初期描画を絞ってDOM/HTMLサイズを軽くする（モバイルの体感速度・hydration負荷対策）。
// 残りは「もっと見る」で段階的に追加描画する。
const INITIAL_VISIBLE = 24
const LOAD_MORE_STEP = 24

// 記事や結果ページから戻った時に条件が残るようにする（このタブを閉じるまで・端末内だけ）
const STORAGE_KEY = 'yun_catalog_filters'
// 検索は入力が止まってから反映し、切り替えは「今のカードが消える→次が現れる」の順（モックと同じ時間）
const SEARCH_DEBOUNCE_MS = 220
const LEAVE_MS = 200

// URLの初期値はhydration後に読み、サーバーの初回HTMLと一致させる。
const subscribeToInitialSearch = () => () => {}
const getInitialSearch = () => window.location.search
const getServerSearch = () => null

function readSavedCriteria(): Criteria | null {
  try {
    return parseSavedCriteria(sessionStorage.getItem(STORAGE_KEY))
  } catch {
    return null
  }
}

function saveCriteria(criteria: Criteria) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(criteria))
  } catch {
    // 保存できない環境では、条件を覚えないだけ
  }
}

// リンクで付いた ?cat= / ?q= は、自分で条件を変えたら実際の条件と合わなくなるので外す。
// 残すと、記事などから戻った時にリンクの条件へ戻ってしまう。
function dropLinkParams() {
  const url = new URL(window.location.href)
  if (!url.searchParams.has('cat') && !url.searchParams.has('q')) return
  url.searchParams.delete('cat')
  url.searchParams.delete('q')
  window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
}

function scrollToSearch() {
  requestAnimationFrame(() => {
    document.getElementById('product-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}

export default function ProductList({ products }: Props) {
  // criteria は操作した瞬間の条件、shown は画面に出ている条件（切り替えの動きの分だけ遅れる）
  const [criteria, setCriteria] = useState<Criteria>(DEFAULT_CRITERIA)
  const [shown, setShown] = useState({ criteria: DEFAULT_CRITERIA, generation: 0 })
  const [inputValue, setInputValue] = useState('')
  const [showMore, setShowMore] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [page, setPage] = useState({ generation: 0, count: INITIAL_VISIBLE, enterFrom: 0 })
  const searchTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // 画面上の操作で条件を変える時。反映待ちの検索があると後から上書きされるので、先に止める
  const apply = (next: Criteria) => {
    clearTimeout(searchTimer.current)
    setCriteria(next)
    saveCriteria(next)
    dropLinkParams()
  }

  const initialSearch = useSyncExternalStore(subscribeToInitialSearch, getInitialSearch, getServerSearch)
  const [initialApplied, setInitialApplied] = useState(false)

  // 初期URL（無ければ前回の条件）は一度だけ取り込む。
  if (initialSearch !== null && !initialApplied) {
    setInitialApplied(true)
    const params = new URLSearchParams(initialSearch)
    const initial = criteriaFromLink(params.get('cat'), params.get('q')) ?? readSavedCriteria()
    if (initial) {
      setCriteria(initial)
      setShown({ criteria: initial, generation: 0 })
      setInputValue(initial.query)
      if (initial.concerns.length > 0 || initial.prices.length > 0) setShowMore(true)
    }
  }

  // トップや診断結果ページなどからのリンクでは、指定の条件を反映した一覧へ移動。
  // サイト内の移動では、最初の描画の時点でアドレスがまだ移動元のままなので、描画後に読み直して反映する。
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams(window.location.search)
      const linked = criteriaFromLink(params.get('cat'), params.get('q'))
      if (!linked) return
      setCriteria(linked)
      setShown((current) => ({ criteria: linked, generation: current.generation }))
      setInputValue(linked.query)
      setShowMore(linked.concerns.length > 0 || linked.prices.length > 0)
      saveCriteria(linked)
      scrollToSearch()
    }, 0)
    return () => clearTimeout(timer)
  }, [])

  // 同一ページ内（トップの「迷ったらここから」カードなど）からのフィルター切替
  useEffect(() => {
    const onSetFilter = (event: Event) => {
      const detail = (event as CustomEvent).detail as { cat?: string; q?: string } | undefined
      const next = criteriaFromLink(detail?.cat, detail?.q)
      if (!next) return
      clearTimeout(searchTimer.current)
      setCriteria(next)
      saveCriteria(next)
      setInputValue(next.query)
      if (next.concerns.length > 0) setShowMore(true)
      scrollToSearch()
    }
    window.addEventListener('yun:set-filter', onSetFilter)
    return () => window.removeEventListener('yun:set-filter', onSetFilter)
  }, [])

  useEffect(() => () => clearTimeout(searchTimer.current), [])

  // 条件が変わったら、今のカードを消してから次のカードを出す
  const leaving = shown.criteria !== criteria
  useEffect(() => {
    if (!leaving) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => {
      setShown((current) => ({ criteria, generation: current.generation + 1 }))
    }, reduce ? 0 : LEAVE_MS)
    return () => clearTimeout(timer)
  }, [criteria, leaving])

  const filtered = useMemo(() => filterProducts(products, shown.criteria), [products, shown.criteria])

  // 条件が変わった描画では、表示件数を最初の24件に戻す
  const isCurrentPage = page.generation === shown.generation
  const visibleCount = isCurrentPage ? page.count : INITIAL_VISIBLE
  const enterFrom = isCurrentPage ? page.enterFrom : 0
  const visible = filtered.slice(0, visibleCount)
  const hasMore = filtered.length > visibleCount

  const track = (type: string, value: string) => {
    sendGAEvent('event', 'filter_apply', { filter_type: type, filter_value: value })
  }

  // 入力中でまだ反映されていない文字も含めた、今の条件
  const live = { ...criteria, query: inputValue }

  const selectStep = (step: StepId) => {
    if (step === criteria.step) return
    apply({ ...live, step })
    track('category', step)
  }

  const toggleConcern = (id: ConcernId) => {
    const selected = criteria.concerns.includes(id)
    apply({ ...live, concerns: selected ? criteria.concerns.filter((v) => v !== id) : [...criteria.concerns, id] })
    if (!selected) track('concern', id)
  }

  const togglePrice = (id: PriceId) => {
    const selected = criteria.prices.includes(id)
    apply({ ...live, prices: selected ? criteria.prices.filter((v) => v !== id) : [...criteria.prices, id] })
    if (!selected) track('price', id)
  }

  const changeSort = (sort: SortId) => {
    apply({ ...live, sort })
    track('sort', sort)
  }

  const changeQuery = (value: string) => {
    setInputValue(value)
    clearTimeout(searchTimer.current)
    searchTimer.current = setTimeout(() => apply({ ...criteria, query: value }), SEARCH_DEBOUNCE_MS)
  }

  // Enter・入力欄を離れた時は、反映待ちを飛ばして確定する
  const commitSearch = () => {
    if (inputValue !== criteria.query) apply(live)
    const query = inputValue.trim()
    if (!query) return
    sendGAEvent('event', 'search_submit', {
      search_term: query,
      result_count: filterProducts(products, live).length,
      category: criteria.step,
    })
  }

  const clearQuery = () => {
    setInputValue('')
    apply({ ...criteria, query: '' })
  }

  const clearAll = () => {
    setInputValue('')
    apply({ ...DEFAULT_CRITERIA, sort: criteria.sort })
  }

  const handleProductOpen = (product: Product) => {
    setSelectedProduct(product)
    sendGAEvent('event', 'product_modal_open', {
      product_id: product.id,
      product_name: product.name,
      brand: product.brand,
      category: product.category,
    })
  }

  const extraCount = criteria.concerns.length + criteria.prices.length
  const active = hasActiveFilter(criteria) || inputValue !== ''

  return (
    <>
      <section className="yd-catalog yd-block yd-type" aria-labelledby="catalog-title">
        <div className="yd-sec-head yd-rv">
          <p className="yd-sec-eyebrow">ITEMS</p>
          <h2 id="catalog-title" className="yd-title">アイテムを探す</h2>
          <p>診断結果に出てくるアイテムは、ここからも探せます。気になるカテゴリや名前で絞り込んでみてください。</p>
        </div>

        <div id="product-list" className="yd-search-box">
          <div className="yd-search-field">
            <input
              type="search"
              value={inputValue}
              onChange={(event) => changeQuery(event.target.value)}
              onBlur={commitSearch}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.currentTarget.blur()
              }}
              placeholder="商品名・ブランド・成分でさがす（例：セラミド）"
              aria-label="商品を検索"
              enterKeyHint="search"
            />
            {inputValue && (
              <button type="button" className="yd-search-clear" onClick={clearQuery} aria-label="検索の文字を消す">×</button>
            )}
          </div>

          <div className="yd-chips" role="group" aria-label="カテゴリで絞り込み">
            {STEPS.map((step) => (
              <button key={step.id} type="button" className="yd-chip" aria-pressed={criteria.step === step.id} onClick={() => selectStep(step.id)}>
                {step.label}
              </button>
            ))}
          </div>

          <div className="yd-filter-actions">
            <button type="button" className="yd-text-btn" aria-expanded={showMore} aria-controls="catalog-more-filters" onClick={() => setShowMore((open) => !open)}>
              悩み・価格でしぼる{extraCount > 0 ? `（${extraCount}件選択中）` : ''} <span aria-hidden="true">{showMore ? '−' : '＋'}</span>
            </button>
            {active && (
              <button type="button" className="yd-text-btn yd-text-btn-clear" onClick={clearAll}>クリア</button>
            )}
          </div>

          <div id="catalog-more-filters" className="yd-more-filters" hidden={!showMore}>
            <div className="yd-filter-group" role="group" aria-label="悩みで絞り込み">
              <p className="yd-filter-label">悩み</p>
              <div className="yd-chips">
                {CONCERNS.map((concern) => (
                  <button key={concern.id} type="button" className="yd-chip" aria-pressed={criteria.concerns.includes(concern.id)} onClick={() => toggleConcern(concern.id)}>
                    {concern.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="yd-filter-group" role="group" aria-label="価格帯で絞り込み">
              <p className="yd-filter-label">価格帯</p>
              <div className="yd-chips">
                {PRICE_BANDS.map((band) => (
                  <button key={band.id} type="button" className="yd-chip" aria-pressed={criteria.prices.includes(band.id)} onClick={() => togglePrice(band.id)}>
                    {band.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="yd-result-meta">
          <p className="yd-count" role="status"><strong>{filtered.length}</strong>件のアイテム</p>
          <select className="yd-sort" aria-label="並び替え" value={criteria.sort} onChange={(event) => changeSort(event.target.value as SortId)}>
            {SORTS.map((sort) => <option key={sort.id} value={sort.id}>{sort.label}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="yd-empty">
            <p>条件に合う商品がありませんでした。<br />キーワードやカテゴリを変えてみてください。</p>
            <button type="button" className="yd-ghost-btn" onClick={clearAll}>条件をクリア</button>
          </div>
        ) : (
          <>
            <div className={`yd-grid${leaving ? ' yd-grid-leaving' : ''}`}>
              {visible.map((product, index) => (
                <ProductCard
                  // 条件が変わるたびに作り直して、現れる動きを最初から再生する
                  key={`${shown.generation}-${product.id}`}
                  product={product}
                  enterIndex={(shown.generation > 0 || enterFrom > 0) && index >= enterFrom ? index - enterFrom : null}
                  onClick={() => handleProductOpen(product)}
                />
              ))}
            </div>

            <p className="yd-price-note">価格は掲載時点の目安です。最新の価格は各販売ページでご確認ください。</p>

            {hasMore && (
              <div className="yd-load-more">
                <button
                  type="button"
                  className="yd-ghost-btn"
                  onClick={() => {
                    const next = visibleCount + LOAD_MORE_STEP
                    setPage({ generation: shown.generation, count: next, enterFrom: visibleCount })
                    sendGAEvent('event', 'load_more', {
                      category: shown.criteria.step,
                      shown: Math.min(next, filtered.length),
                      total: filtered.length,
                    })
                  }}
                >
                  もっと見る <span aria-hidden="true">＋</span>
                </button>
                <p>{visible.length} / {filtered.length} 件を表示中</p>
              </div>
            )}
          </>
        )}
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  )
}
