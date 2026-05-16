import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function Services() {
  const { ref, isVisible } = useIntersectionObserver()

  const services = [
    {
      title: 'Video Production',
      description: 'Cinematic storytelling that captures the essence of your brand with professional cinematography and editing.',
      icon: 'video',
    },
    {
      title: 'Photography',
      description: 'High-end product and lifestyle photography that elevates your brand visual identity.',
      icon: 'camera',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic animations and motion design that bring your message to life with stunning visual effects.',
      icon: 'sparkles',
    },
    {
      title: 'Social Media Content',
      description: 'Scroll-stopping content optimized for every platform and audience engagement.',
      icon: 'phone',
    },
    {
      title: 'Brand Films',
      description: 'Compelling brand narratives that connect emotionally with your target audience.',
      icon: 'film',
    },
    {
      title: 'Post-Production',
      description: 'Color grading, sound design, and VFX that polish your content to perfection.',
      icon: 'layers',
    },
  ]

  const renderIcon = (icon) => {
    const iconProps = 'w-8 h-8 stroke-current'
    switch(icon) {
      case 'video':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      case 'camera':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      case 'sparkles':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      case 'phone':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
      case 'film':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16a1 1 0 001 1h8a1 1 0 001-1V4m0 0a1 1 0 00-1-1H8a1 1 0 00-1 1m0 0V2a1 1 0 011-1h6a1 1 0 011 1v2m0 0h2a2 2 0 012 2v12a2 2 0 01-2 2h-2.5" /></svg>
      case 'layers':
        return <svg className={iconProps} fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      default:
        return null
    }
  }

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
              <div className="mb-4 text-black">{renderIcon(service.icon)}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
