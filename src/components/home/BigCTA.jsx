import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import SmartImage from '../ui/SmartImage.jsx'
import { siteImages } from '../../data/products.js'
import { COLLECTION_LINK } from '../../config/site.js'
import './BigCTA.css'

const defaultTitle = (
  <>Your next <span className="cta__outline">favorite</span><br />kicks are <span className="accent">here.</span></>
)

/**
 * Big dark call-to-action. Used on Home and About.
 * Pass props to change the text; leave them out for the homepage version.
 */
export default function BigCTA({
  eyebrow = 'Step into the scene',
  title = defaultTitle,
  text = 'Don’t follow the scene. Create your own.',
  buttonLabel = 'Explore The Collection',
  buttonTo = COLLECTION_LINK,
  image = siteImages.cta,
}) {
  return (
    <section className="cta">
      <div className="cta__bg"><SmartImage src={image} alt="" /></div>
      <div className="cta__overlay" />
      <div className="container cta__inner">
        <Reveal>
          <p className="sec-head__eyebrow">{eyebrow}</p>
          <h2 className="cta__title display">{title}</h2>
        </Reveal>
        <Reveal delay={120} className="cta__row">
          <p className="cta__text">{text}</p>
          <Button to={buttonTo} size="lg">{buttonLabel}</Button>
        </Reveal>
      </div>
    </section>
  )
}
