import './Marquee.css'

const words = ['Thrifted', 'Quality Checked', 'Affordable', 'Street Ready', 'Step Into The Scene', 'Unique Finds']

/** Endless scrolling text strip. The list is doubled so the loop is seamless. */
export default function Marquee() {
  const row = [...words, ...words]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row.map((w, i) => (
          <span key={i} className="marquee__item display">{w}<i className="marquee__star">✦</i></span>
        ))}
      </div>
    </div>
  )
}
