import Hero from './Hero'
import Marquee from './Marquee'
import About from './About'
import Services from './Services'
import Work from './Work'
import Process from './Process'
import Team from './Team'
import Testimonials from './Testimonials'
import Contact from './Contact'

export default function Home({ introDone }) {
  return (
    <>
      <Hero introDone={introDone} />
      <Marquee />
      <About />
      <Services />
      <Work />
      <Process />
      <Team />
      <Testimonials />
      <Contact />
    </>
  )
}
