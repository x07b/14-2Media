import { motion } from 'framer-motion'
import { config } from '../config/env'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.23, 1, 0.82, 1] },
    },
  }

  const floatingVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.9, ease: 'easeOut' },
    },
  }

  const floatingAnimation = (delay) => ({
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  })

  return (
    <section className="canvas relative pt-24 pb-32 lg:pt-40 lg:pb-48 overflow-hidden">
      <div className="container-wide">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-yellow-300 rounded-full"
          >
            <span className="w-2 h-2 bg-black rounded-full"></span>
            <span className="text-sm font-semibold text-black">Launch</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6 text-center max-w-4xl"
          >
            Creative production<br />for brands that <span className="text-gray-400">move.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto mb-16 text-center leading-relaxed"
          >
            14-2 Media crafts cinematic content, visual campaigns, and digital stories with precision and impact.
          </motion.p>

          {/* Central visual with floating cards */}
          <motion.div
            variants={itemVariants}
            className="relative w-full max-w-4xl mx-auto mb-20 h-80"
          >
            {/* Central focal point (featured image) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1533228100845-08145b01de14?w=500&h=600&fit=crop"
                alt="Featured Work"
                className="w-56 h-64 rounded-3xl shadow-2xl object-cover"
              />
            </div>

            {/* Floating cards around center */}
            <motion.div
              variants={floatingVariants}
              animate="visible"
              {...floatingAnimation(0)}
              className="absolute left-0 top-8 w-32 h-40 rounded-2xl shadow-lg overflow-hidden border border-gray-200"
            >
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=250&fit=crop"
                alt="Portfolio"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              variants={floatingVariants}
              animate="visible"
              transition={{ delay: 0.2 }}
              {...floatingAnimation(0.3)}
              className="absolute right-0 bottom-12 w-36 h-44 rounded-2xl shadow-lg overflow-hidden border border-gray-200"
            >
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=250&fit=crop"
                alt="Portfolio"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              variants={floatingVariants}
              animate="visible"
              transition={{ delay: 0.4 }}
              {...floatingAnimation(0.6)}
              className="absolute -left-8 bottom-4 w-28 h-32 rounded-2xl shadow-lg overflow-hidden border border-gray-200"
            >
              <img
                src="https://images.unsplash.com/photo-1559028615-cd4628902d4a?w=200&h=250&fit=crop"
                alt="Portfolio"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a href="#work" className="btn-primary">
              View Works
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
