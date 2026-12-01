import Link from 'next/link'
import { useState } from 'react'
import { Ruler, Shell } from '@/features/global/Shell'
import { finderPath, routinePath } from '@/features/global/catalog'

const skins = ['Dry', 'Combination', 'Oily', 'Sensitive']
const concerns = ['Dark spots & dullness', 'Dryness & barrier', 'Sensitivity & redness', 'Pores & texture']

function Choice({label, question, choices, selected, choose}: {
  label: string; question: string; choices: string[]; selected: string; choose: (item: string) => void
}) {
  return <>
    <p className="step-label">{label}</p><p className="step-q">{question}</p>
    <div className="opt-row" role="group" aria-label={question}>{choices.map(choice =>
      <button type="button" className="opt" key={choice} aria-pressed={selected === choice} onClick={() => choose(choice)}>{choice}</button>
    )}</div>
  </>
}

export default function Finder() {
  const [skin, setSkin] = useState('')
  const [concern, setConcern] = useState('')
  const available = skin === skins[0] && concern === concerns[0]
  return <Shell path={finderPath} title="Find your Japanese skincare routine" description="Choose your skin type and main concern to explore the Japanese skincare editions Yun reviewed.">
    <div className="hero"><div className="wrap">
      <h1 className="rise">Find your Japanese <em>skincare routine.</em></h1>
      <p className="lede rise-2">I’m Yun, a former cosmetic formulator in Japan. Choose your skin type and main concern to see what I’d pick from Japanese drugstore shelves, down to the formula and size I reviewed.</p>
      <Ruler />
    </div></div>
    <section className="block" aria-label="Find a routine"><div className="wrap">
      <div className="finder-shell"><div className="finder-grid">
        <div className="finder-form">
          <Choice label="Step 1 of 2 — Skin type" question="How does your skin usually feel?" choices={skins} selected={skin} choose={setSkin} />
          <Choice label="Step 2 of 2 — Main concern" question="What do you want to work on first?" choices={concerns} selected={concern} choose={setConcern} />
          <p className="finder-note">Each pick uses both answers and matches the edition I reviewed to the international listing.</p>
        </div>
        <div className="finder-results" aria-live="polite" aria-atomic="true">
          {skin && concern ? <div className="open-box">
            <p className="step-label">{available ? 'Routine open' : 'In preparation'}</p>
            <h2>{skin} × {concern}</h2>
            {available ? <><p>See the four steps, from d program lotion to Skin Aqua morning UV, with my notes on who each product suits.</p>
              <Link href={routinePath} className="btn btn-solid">Open this routine →</Link></> :
              <p>I haven’t published picks for this combination yet.</p>}
          </div> : <div className="results-empty"><p className="big">{skin || concern ? 'Almost there' : 'Your routine will appear here'}</p><p>{skin ? 'Choose a main concern.' : concern ? 'Choose a skin type.' : 'Choose a skin type and a concern.'}</p></div>}
        </div>
      </div></div>
      <p className="finder-hint">Available now · <Link href={routinePath}>Dry × Dark spots &amp; dullness</Link>. Other combinations are in preparation.</p>
    </div></section>
  </Shell>
}
