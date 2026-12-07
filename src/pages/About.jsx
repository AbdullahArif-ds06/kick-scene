import AboutHero from '../components/about/AboutHero.jsx'
import Story from '../components/about/Story.jsx'
import Mission from '../components/about/Mission.jsx'
import WhyStarted from '../components/about/WhyStarted.jsx'
import Team from '../components/about/Team.jsx'
import Values from '../components/about/Values.jsx'
import BigCTA from '../components/home/BigCTA.jsx'
import { aboutImages } from '../data/about.js'

/** About Us page. Text lives in src/data/about.js */
export default function About() {
  return (
    <>
      <AboutHero />
      <Story />
      <Mission />
      <WhyStarted />
      <Team />
      <Values />
      <BigCTA
        eyebrow="Welcome in"
        title={<>Now you&rsquo;re part<br />of the <span className="accent">scene.</span></>}
        text="Explore our collection and find the pair that matches your style."
        buttonLabel="Explore Our Kicks"
        image={aboutImages.cta}
      />
    </>
  )
}
