import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import FeaturedWork from '../components/FeaturedWork'
import CreativeProcess from '../components/CreativeProcess'
import Testimonials from '../components/Testimonials'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeaturedWork />
      <CreativeProcess />
      <Testimonials />
      <ContactCTA />
      <Footer />
    </>
  )
}
