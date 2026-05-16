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
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <section id="about" className="section-padding canvas" ref={ref}>
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              About 14-2 Media
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a creative powerhouse dedicated to transforming brands through compelling visual storytelling and innovative production. With a team of seasoned professionals, we blend art, technology, and strategy to create unforgettable experiences.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              From concept to delivery, we obsess over every detail, ensuring your brand story is told with precision, creativity, and impact. Our mission is simple: to help brands stand out in a crowded digital landscape.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="grid grid-cols-2 gap-8"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="p-8 bg-white rounded-xl border border-gray-200 text-center hover:border-gray-300 hover:shadow-lg transition-all duration-300"
              >
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
