import SmartImage from '../ui/SmartImage.jsx'
import { aboutImages } from '../../data/about.js'
import './AboutHero.css'

export default function AboutHero() {
  return (
    <section className="ahero">
      <div className="ahero__media">
        <SmartImage src={aboutImages.hero} alt="Sneakers on the street" eager />
      </div>
      <div className="ahero__shade" />

      <div className="container ahero__inner">
        <p className="ahero__eyebrow">More than just a sneaker brand</p>
        <h1 className="ahero__title display">
          <span style={{ '--d': '0.05s' }}>We&rsquo;re here</span>
          <span style={{ '--d': '0.15s' }}>to <em>change</em></span>
          <span style={{ '--d': '0.25s' }}>the game.</span>
        </h1>
        <div className="ahero__bottom">
          <p className="ahero__text">
            Four friends. One passion. A whole lot of kicks. Welcome to <strong>KICK SCENE</strong>.
          </p>
          <a href="#story" className="ahero__scroll" aria-label="Scroll to our story">
            <span className="ahero__scroll-line" />
            <span>Scroll</span>
          </a>
        </div>
      </div>

      <span className="ahero__side" aria-hidden="true">Islamabad · Pakistan · Step into the scene</span>
    </section>
  )
}
