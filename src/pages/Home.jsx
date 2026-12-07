import Hero from '../components/home/Hero.jsx'
import Marquee from '../components/home/Marquee.jsx'
import FeaturedKicks from '../components/home/FeaturedKicks.jsx'
import WhyUs from '../components/home/WhyUs.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import AboutPreview from '../components/home/AboutPreview.jsx'
import BigCTA from '../components/home/BigCTA.jsx'

/** The homepage is just a stack of sections — reorder or remove freely. */
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedKicks />
      <WhyUs />
      <HowItWorks />
      <AboutPreview />
      <BigCTA />
    </>
  )
}
