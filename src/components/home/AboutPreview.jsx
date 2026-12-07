import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { siteImages } from '../../data/products.js'
import './AboutPreview.css'

export default function AboutPreview() {
  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <Reveal className="about__visual">
          <div className="about__img"><SmartImage src={siteImages.about} alt="Friends in sneakers on the street" /></div>
          <div className="about__stamp">
            <span className="display">4</span>
            <p>friends<br />1 scene</p>
          </div>
          <div className="about__chip">COMSATS · Islamabad</div>
        </Reveal>

        <div className="about__copy">
          <Reveal><p className="sec-head__eyebrow">Our story</p></Reveal>
          <Reveal delay={80}>
            <h2 className="about__title display">
              Four friends.<br />One scene.<br /><span className="accent">A shared passion.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="about__text">
              KICK SCENE started with four university friends who shared a passion for sneakers,
              streetwear and entrepreneurship. What began as an idea became a mission to bring
              affordable and stylish kicks to everyone.
            </p>
          </Reveal>
          <Reveal delay={240} className="about__actions">
            <Button to="/about" variant="dark">Meet Our Story</Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
