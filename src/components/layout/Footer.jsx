import { Link } from 'react-router-dom'
import Logo from '../ui/Logo.jsx'
import { InstagramIcon, WhatsappIcon, MailIcon } from '../ui/Icons.jsx'
import { NAV_LINKS, CONTACT, whatsappLink } from '../../config/site.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo size="lg" />
            <p className="footer__tagline display">Step into the scene.</p>
            <p className="footer__desc">
              Quality-checked, affordable thrifted sneakers for students, sneakerheads and everyone
              in between. Run by four friends from COMSATS University Islamabad.
            </p>
          </div>

          <nav className="footer__col" aria-label="Footer">
            <h4>Explore</h4>
            <ul>
              {NAV_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <div className="footer__col">
            <h4>Get in touch</h4>
            <ul className="footer__contact">
              <li><a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon />{CONTACT.instagramHandle}</a></li>
              <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer"><WhatsappIcon />WhatsApp us</a></li>
              <li><a href={`mailto:${CONTACT.email}`}><MailIcon />{CONTACT.email}</a></li>
            </ul>
            <p className="footer__loc">{CONTACT.location}</p>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} KICK SCENE. All rights reserved.</p>
          <p>Thrifted with love in Islamabad.</p>
        </div>
      </div>
    </footer>
  )
}
