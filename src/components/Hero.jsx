import { motion } from 'framer-motion'
import { config } from '../config/env'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.82, 1] },
    },
  }

  const floatingVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  const floatingAnimation = (delay) => ({
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  })

  return (
    <section className="canvas relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container-wide">
        <div className="relative">
          {/* Floating cards background */}
          <div className="absolute inset-0 flex items-center justify-center gap-8 -z-10 hidden lg:flex">
            <motion.div
              variants={floatingVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
              {...floatingAnimation(0)}
              className="floating-card w-40 h-56 bg-gradient-to-br from-teal-400 to-teal-500 opacity-20"
            />
            <motion.div
              variants={floatingVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.5 }}
              {...floatingAnimation(0.2)}
              className="floating-card w-48 h-64 bg-gradient-to-br from-emerald-400 to-emerald-500 opacity-15"
            />
            <motion.div
              variants={floatingVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.7 }}
              {...floatingAnimation(0.4)}
              className="floating-card w-40 h-56 bg-gradient-to-br from-cyan-400 to-cyan-500 opacity-20"
            />
          </div>

          {/* Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center relative z-10"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6"
            >
              Creative production<br />for brands that move.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-12"
            >
              14-2 Media crafts cinematic content, visual campaigns, and digital stories with precision and impact.
            </motion.p>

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
      </div>
    </section>
  )
}
