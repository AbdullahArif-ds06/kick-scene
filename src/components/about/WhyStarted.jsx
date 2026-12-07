import Reveal from '../ui/Reveal.jsx'
import { reasons } from '../../data/about.js'
import './WhyStarted.css'

export default function WhyStarted() {
  return (
    <section className="section whys">
      <div className="container">
        <div className="whys__head">
          <Reveal><p className="sec-head__eyebrow">The reason</p></Reveal>
          <Reveal delay={80}><h2 className="whys__title display">Why we <span className="accent">started.</span></h2></Reveal>
        </div>

        <ol className="whys__list">
          {reasons.map(({ title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="whys__row">
              <span className="whys__num display">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="whys__row-title display">{title}</h3>
              <p className="whys__text">{text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
