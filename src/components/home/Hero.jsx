import Button from '../ui/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { ShieldIcon, TagIcon, CapIcon } from '../ui/Icons.jsx'
import { siteImages } from '../../data/products.js'
import './Hero.css'

const perks = [
  { icon: ShieldIcon, label: 'Every pair quality checked' },
  { icon: TagIcon, label: 'Student-friendly prices' },
  { icon: CapIcon, label: 'Built by COMSATS students' },
]

export default function Hero() {
  return (
    <section className="hero" id="home">
      <span className="hero__bg-word display" aria-hidden="true">SCENE</span>

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow"><span className="hero__dot" /> Thrifted sneakers · Islamabad</p>
          <h1 className="hero__title display">
            <span className="hero__line" style={{ '--d': '0.05s' }}>Not just shoes.</span>
            <span className="hero__line" style={{ '--d': '0.15s' }}>It&rsquo;s a <em className="hero__mark">whole</em></span>
            <span className="hero__line" style={{ '--d': '0.25s' }}>scene.</span>
          </h1>
          <p className="hero__text">
            Discover your next favorite kicks. Premium styles, affordable prices and unique thrifted
            sneakers curated for your everyday streetwear game.
          </p>
          <div className="hero__actions">
            <Button to="/#collection" size="lg">Explore Collection</Button>
            <Button to="/about" variant="outline" size="lg" arrow={false}>Discover Our Story</Button>
          </div>
          <ul className="hero__perks">
            {perks.map(({ icon: Icon, label }) => (
              <li key={label}><Icon />{label}</li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <SmartImage src={siteImages.hero} alt="Sneaker in street light" eager />
            <div className="hero__shade" />
            <div className="hero__caption">
              <span>Drop 01</span>
              <strong className="display">Fresh pairs weekly</strong>
            </div>
          </div>

          {/* rotating circular badge */}
          <div className="hero__badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
              <text><textPath href="#circ">THRIFTED • CHECKED • LOVED • STEP IN •</textPath></text>
            </svg>
            <span className="hero__badge-core display">KS</span>
          </div>

          <div className="hero__tag">
            <span className="hero__tag-label">Starting from</span>
            <span className="display hero__tag-price">Rs 6,500</span>
          </div>
        </div>
      </div>
    </section>
  )
}
