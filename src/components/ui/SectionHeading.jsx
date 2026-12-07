import Reveal from './Reveal.jsx'
import './SectionHeading.css'

/** Eyebrow + big title + optional subtitle. Use `light` on dark backgrounds. */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'left', light = false, children }) {
  return (
    <Reveal className={`sec-head sec-head--${align} ${light ? 'sec-head--light' : ''}`}>
      {eyebrow && <p className="sec-head__eyebrow">{eyebrow}</p>}
      <h2 className="sec-head__title display">{title}</h2>
      {subtitle && <p className="sec-head__sub">{subtitle}</p>}
      {children}
    </Reveal>
  )
}
