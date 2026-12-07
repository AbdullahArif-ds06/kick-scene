import Reveal from '../ui/Reveal.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { TagIcon, ShieldIcon, SparkIcon, HeartIcon } from '../ui/Icons.jsx'
import { missionPoints, aboutImages } from '../../data/about.js'
import './Mission.css'

const icons = { tag: TagIcon, shield: ShieldIcon, spark: SparkIcon, heart: HeartIcon }

export default function Mission() {
  return (
    <section className="section mission">
      <div className="container">
        <div className="mission__top">
          <Reveal>
            <p className="sec-head__eyebrow">Our mission</p>
            <h2 className="mission__title display">Our mission.<br /><span className="mission__outline">Your style.</span></h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mission__text">
              Our mission is simple: make great sneaker style accessible without the premium price tag.
              We carefully select and inspect every pair so our customers can shop with confidence.
            </p>
          </Reveal>
        </div>

        <div className="mission__grid">
          <Reveal className="mission__photo">
            <SmartImage src={aboutImages.mission} alt="Sneakers in a street setting" />
            <span className="mission__stamp display">100%<small>checked before listing</small></span>
          </Reveal>
          {missionPoints.map(({ icon, title, text }, i) => {
            const Icon = icons[icon] || SparkIcon
            return (
              <Reveal key={title} delay={i * 90} className={`mission__card ${i === 0 ? 'mission__card--hot' : ''}`}>
                <Icon className="mission__icon" />
                <h3 className="mission__card-title">{title}</h3>
                <p>{text}</p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
