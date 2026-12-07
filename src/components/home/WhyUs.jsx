import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import { TagIcon, ShieldIcon, SparkIcon, CapIcon } from '../ui/Icons.jsx'
import './WhyUs.css'

const features = [
  { icon: TagIcon, title: 'Affordable Kicks', text: 'Find your favorite sneaker styles without spending a fortune.' },
  { icon: ShieldIcon, title: 'Quality Checked', text: 'Every pair is inspected before being listed.' },
  { icon: SparkIcon, title: 'Unique Finds', text: 'Discover different styles and standout sneakers.' },
  { icon: CapIcon, title: 'Built By Students', text: 'Founded by four university friends with a passion for sneakers and entrepreneurship.' },
]

export default function WhyUs() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <SectionHeading
          light
          eyebrow="Why Kick Scene"
          title={<>Why the <span className="accent">scene?</span></>}
          subtitle="Premium-looking kicks, honest condition ratings and prices that make sense for students."
        />
        <div className="why__grid">
          {features.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="why__card">
              <span className="why__num display">0{i + 1}</span>
              <span className="why__icon"><Icon /></span>
              <h3 className="why__title display">{title}</h3>
              <p className="why__text">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
