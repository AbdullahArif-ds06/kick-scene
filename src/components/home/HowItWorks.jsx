import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { SearchIcon, CheckIcon, ChatIcon } from '../ui/Icons.jsx'
import { whatsappLink } from '../../config/site.js'
import './HowItWorks.css'

const steps = [
  { n: '01', icon: SearchIcon, title: 'Explore', text: 'Browse our latest sneaker collection.' },
  { n: '02', icon: CheckIcon, title: 'Choose', text: 'Select your favorite pair and check its size and condition.' },
  { n: '03', icon: ChatIcon, title: 'Order', text: 'Contact us on WhatsApp and place your order.' },
]

export default function HowItWorks() {
  return (
    <section className="section how" id="how-it-works">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="How it works"
          title={<>Get your kicks<br />in <span className="accent">3 steps.</span></>}
        />
        <ol className="how__steps">
          {steps.map(({ n, icon: Icon, title, text }, i) => (
            <Reveal as="li" key={n} delay={i * 140} className="how__step">
              <span className="how__n display">{n}</span>
              <span className="how__icon"><Icon /></span>
              <h3 className="how__title display">{title}</h3>
              <p className="how__text">{text}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="how__cta">
          <Button href={whatsappLink()} variant="dark" size="lg">Start on WhatsApp</Button>
        </Reveal>
      </div>
    </section>
  )
}
