import { motion } from 'framer-motion'
import { config } from '../config/env'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="pt-40 pb-20 lg:pt-56 lg:pb-32 bg-white">
      <div className="container-wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight mb-6"
          >
            Turning Ideas<br />Into Motion
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mb-12"
          >
            Creative production and visual storytelling for brands that want to stand out. We blend art, strategy, and technology to create unforgettable experiences.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#work" className="btn-primary">
              View Our Work
            </a>
            <a href={`mailto:${config.contactEmail}`} className="btn-secondary">
              Start a Project
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
