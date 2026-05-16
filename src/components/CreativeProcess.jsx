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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.23, 1, 0.82, 1] },
    },
  }

  const counterVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  }

  return (
    <section id="process" className="section-padding canvas" ref={ref}>
      <div className="container-wide max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Creative Process
          </h2>
          <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
            A systematic approach to delivering exceptional creative work, every single time.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - hidden on mobile, visible on md+ */}
          <motion.div
            initial={{ height: 0 }}
            animate={isVisible ? { height: '100%' } : { height: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="hidden md:block absolute left-1/2 top-0 w-1 bg-gradient-to-b from-black to-gray-200 -translate-x-1/2"
          />

          {/* Steps */}
          <div className="space-y-8 md:space-y-16">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 }}
                className={`flex flex-col md:flex-row gap-6 md:gap-8 md:gap-12 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className="flex-1 md:pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ delay: index * 0.1 + 0.3 }}
                    className={`p-6 rounded-2xl border border-gray-200 hover:border-black hover:shadow-lg transition-all duration-300 text-left md:text-left`}
                  >
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                  </motion.div>
                </div>

                {/* Circle connector */}
                <motion.div
                  variants={counterVariants}
                  initial="hidden"
                  animate={isVisible ? "visible" : "hidden"}
                  transition={{ delay: index * 0.1 + 0.2 }}
                  className="hidden md:flex items-start justify-center flex-shrink-0 w-24 pt-4"
                >
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-black to-gray-700 rounded-full"
                      animate={{
                        boxShadow: isVisible ? [
                          '0 0 0 0px rgba(0,0,0,0.3)',
                          '0 0 0 8px rgba(0,0,0,0.1)',
                          '0 0 0 0px rgba(0,0,0,0.3)',
                        ] : '0 0 0 0px rgba(0,0,0,0.3)',
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.15,
                      }}
                    />
                    <span className="relative text-white font-bold text-lg z-10">{step.number}</span>
                  </div>
                </motion.div>

                {/* Empty space on opposite side - hidden on mobile */}
                <div className="hidden md:flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
