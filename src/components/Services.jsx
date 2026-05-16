import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function Services() {
  const { ref, isVisible } = useIntersectionObserver()

  const services = [
    {
      title: 'Video Production',
      description: 'Cinematic storytelling that captures the essence of your brand with professional cinematography and editing.',
      icon: '🎬',
    },
    {
      title: 'Photography',
      description: 'High-end product and lifestyle photography that elevates your brand visual identity.',
      icon: '📸',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic animations and motion design that bring your message to life with stunning visual effects.',
      icon: '✨',
    },
    {
      title: 'Social Media Content',
      description: 'Scroll-stopping content optimized for every platform and audience engagement.',
      icon: '📱',
    },
    {
      title: 'Brand Films',
      description: 'Compelling brand narratives that connect emotionally with your target audience.',
      icon: '🎥',
    },
    {
      title: 'Post-Production',
      description: 'Color grading, sound design, and VFX that polish your content to perfection.',
      icon: '🎞️',
    },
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
    <section id="services" className="section-padding canvas" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Services
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            A complete suite of creative solutions tailored to amplify your brand.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              className="p-8 border border-gray-200 rounded-xl hover:border-black hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
