import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function CreativeProcess() {
  const { ref, isVisible } = useIntersectionObserver()

  const steps = [
    {
      number: '01',
      title: 'Discovery',
      description: 'We dive deep into understanding your brand, audience, and goals through strategic consultation.',
    },
    {
      number: '02',
      title: 'Ideation',
      description: 'Creative brainstorming sessions to develop unique concepts that resonate with your target market.',
    },
    {
      number: '03',
      title: 'Development',
      description: 'Bringing ideas to life through storyboarding, scriptwriting, and detailed planning.',
    },
    {
      number: '04',
      title: 'Production',
      description: 'High-quality execution using state-of-the-art equipment and industry-leading talent.',
    },
    {
      number: '05',
      title: 'Post-Production',
      description: 'Meticulous editing, color grading, sound design, and VFX to perfect your content.',
    },
    {
      number: '06',
      title: 'Delivery',
      description: 'Final optimization for all platforms and formats, ensuring maximum impact and reach.',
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
    <section id="process" className="section-padding canvas" ref={ref}>
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Creative Process
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            A systematic approach to delivering exceptional creative work, every single time.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="space-y-8"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="flex gap-8 pb-8 border-b border-gray-200 last:border-b-0"
            >
              <div className="flex-shrink-0">
                <span className="text-5xl font-bold text-gray-200">{step.number}</span>
              </div>
              <div className="flex-grow pt-2">
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
