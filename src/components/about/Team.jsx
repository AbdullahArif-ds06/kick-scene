import Reveal from '../ui/Reveal.jsx'
import { team } from '../../data/about.js'
import './Team.css'

/** Card for one founder. With no photo it shows a styled placeholder. */
function TeamCard({ member, index }) {
  const num = String(index + 1).padStart(2, '0')
  return (
    <article className="tcard">
      <div className="tcard__photo">
        {member.photo ? (
          <img src={member.photo} alt={member.name} loading="lazy" />
        ) : (
          <div className="tcard__placeholder" role="img" aria-label={`${member.name} photo coming soon`}>
            <span className="tcard__ph-num display">{num}</span>
            <span className="tcard__ph-label">Photo coming soon</span>
          </div>
        )}
        <span className="tcard__index">KS — {num}</span>
      </div>
      <div className="tcard__body">
        <p className="tcard__role">{member.role}</p>
        <h3 className="tcard__name display">{member.name}</h3>
        <p className="tcard__intro">{member.intro}</p>
      </div>
    </article>
  )
}

export default function Team() {
  return (
    <section className="section team">
      <span className="team__bg-word display" aria-hidden="true">THE CREW</span>
      <div className="container">
        <div className="team__head">
          <Reveal>
            <p className="sec-head__eyebrow">The people behind the scene</p>
            <h2 className="team__title display">Four friends.<br /><span className="accent">One vision.</span></h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="team__text">
              Behind KICK SCENE are four university friends working together to turn their shared
              passion into something real.
            </p>
          </Reveal>
        </div>
        <div className="team__grid">
          {team.map((m, i) => (
            <Reveal key={m.name + i} delay={i * 110} className="team__cell">
              <TeamCard member={m} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
