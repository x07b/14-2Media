import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'
import { config } from '../config/env'

export default function ContactCTA() {
  const { ref, isVisible } = useIntersectionObserver()

  return (
    <section className="section-padding canvas bg-black text-white" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Ready to Create<br />Something Extraordinary?
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-12 leading-relaxed">
            Let's collaborate to bring your creative vision to life. Reach out and let's start a conversation about your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`mailto:${config.contactEmail}`} className="px-8 py-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
              Get In Touch
            </a>
            <a href={`tel:${config.phone}`} className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
              Call Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
