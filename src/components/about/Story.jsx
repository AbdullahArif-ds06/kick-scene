import Reveal from '../ui/Reveal.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { story, storyQuote, aboutImages } from '../../data/about.js'
import './Story.css'

export default function Story() {
  return (
    <section className="section story" id="story">
      <div className="container story__grid">
        <div className="story__left">
          <Reveal><p className="sec-head__eyebrow">Our story</p></Reveal>
          <Reveal delay={80}>
            <h2 className="story__title display">It started with <span className="accent">four friends.</span></h2>
          </Reveal>
          <Reveal delay={160} className="story__images">
            <div className="story__img story__img--main"><SmartImage src={aboutImages.storyMain} alt="Sneakers lined up" /></div>
            <div className="story__img story__img--small"><SmartImage src={aboutImages.storySmall} alt="Sneaker detail" /></div>
            <span className="story__label">Since day one · COMSATS ISB</span>
          </Reveal>
        </div>

        <div className="story__right">
          {story.map((para, i) => (
            <Reveal key={i} delay={i * 90}>
              <p className={`story__p ${i === 0 ? 'story__p--lead' : ''}`}>{para}</p>
            </Reveal>
          ))}
          <Reveal as="blockquote" className="story__quote">
            <span className="story__quote-mark display" aria-hidden="true">&ldquo;</span>
            <p className="display">{storyQuote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
