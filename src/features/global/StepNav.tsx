import { useEffect, useRef, useState } from 'react'
import { steps } from './catalog'

export default function StepNav() {
  const nav = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  useEffect(() => {
    const cards = steps.map(step => document.getElementById(step.id))
    let frame = 0
    const update = () => {
      frame = 0
      const anchor = Math.max(nav.current?.getBoundingClientRect().bottom || 0, innerHeight * 0.4)
      let index = 0
      cards.forEach((card, i) => { if (card && card.getBoundingClientRect().top <= anchor) index = i })
      if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) index = cards.length - 1
      setActive(index)
    }
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pageshow', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', schedule)
    }
  }, [])
  return <nav ref={nav} className="stepnav" aria-label="Routine steps"><div className="wrap">
    <div className="stepnav-row">{steps.map((step, index) =>
      <a key={step.id} href={'#' + step.id} aria-current={active === index ? 'step' : undefined}><span className="n">{String(index + 1).padStart(2,'0')}</span>{step.name}</a>)}</div>
    <div className="stepnav-track" aria-hidden="true"><div className="stepnav-fill" style={{width:'25%', transform:'translateX(' + (active * 100) + '%)'}} /></div>
  </div></nav>
}
