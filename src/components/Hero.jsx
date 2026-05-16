import { motion } from 'framer-motion'
import { config } from '../config/env'

export default function Hero() {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.23, 1, 0.82, 1] },
    },
  }

  return (
    <section className="relative w-full h-screen min-h-96 overflow-hidden">
      {/* Full-width background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1533228100845-08145b01de14?w=1200&h=800&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.12, delayChildren: 0.1 }}
          className="container-wide flex flex-col items-center text-center text-white px-4"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full border border-white/30"
          >
            <span className="w-2 h-2 bg-white rounded-full"></span>
            <span className="text-sm font-semibold text-white">14-2 Media</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6 max-w-5xl"
          >
            Creative Production for Brands That Move
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-xl max-w-2xl mb-12 leading-relaxed text-white/90"
          >
            Cinematic content, visual campaigns, and digital stories crafted with precision and impact.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#work" className="btn-primary bg-white text-black hover:bg-gray-100">
              View Works
            </a>
            <a href={`mailto:${config.contactEmail}`} className="btn-secondary border-white text-white hover:bg-white hover:text-black">
              Start a Project
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
