import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function About() {
  const { ref, isVisible } = useIntersectionObserver()

  const stats = [
    { number: '50+', label: 'Projects Completed' },
    { number: '20+', label: 'Brand Partners' },
    { number: '5+', label: 'Years of Excellence' },
    { number: '100%', label: 'Client Satisfaction' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="about" className="section-padding canvas" ref={ref}>
      <div className="container-wide max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            About 14-2 Media
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            We are a creative powerhouse dedicated to transforming brands through compelling visual storytelling and innovative production.
          </p>
        </motion.div>

        {/* Timeline/Vertical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left: Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-4 md:space-y-6"
          >
            <div className="p-6 md:p-8 bg-gray-50 rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-black">Our Mission</h3>
              <p className="text-sm md:text-base text-gray-700 leading-relaxed">
                With a team of seasoned professionals, we blend art, technology, and strategy to create unforgettable experiences. From concept to delivery, we obsess over every detail.
              </p>
            </div>
            <div className="p-6 md:p-8 bg-black text-white rounded-2xl">
              <h3 className="text-xl md:text-2xl font-bold mb-4">Our Promise</h3>
              <p className="text-sm md:text-base text-gray-100 leading-relaxed">
                Precision, creativity, and impact. We help brands stand out in a crowded digital landscape with visual stories that resonate and convert.
              </p>
            </div>
          </motion.div>

          {/* Right: Stats Timeline */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="relative space-y-6"
          >
            {/* Vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-black via-gray-300 to-transparent"></div>

            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="relative pl-20 pt-2"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-3 w-12 h-12 bg-black rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-sm font-bold text-white">{index + 1}</span>
                </div>
                {/* Content */}
                <div className="bg-gray-50 p-4 md:p-6 rounded-xl hover:shadow-lg transition-shadow">
                  <p className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-2">{stat.number}</p>
                  <p className="text-gray-600 font-semibold text-xs md:text-sm uppercase tracking-wide">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
