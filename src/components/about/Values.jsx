import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { values } from '../../data/about.js'
import './Values.css'

export default function Values() {
  return (
    <section className="section values">
      <div className="container">
        <SectionHeading
          eyebrow="Our values"
          title={<>What we <span className="accent">stand for.</span></>}
        />
        <div className="values__grid">
          {values.map(({ title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="vcard">
              <span className="vcard__letter display" aria-hidden="true">{title[0]}</span>
              <span className="vcard__num">0{i + 1}</span>
              <div className="vcard__content">
                <h3 className="vcard__title display">{title}</h3>
                <p className="vcard__text">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
