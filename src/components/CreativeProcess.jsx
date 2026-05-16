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
      <div className="container-wide max-w-6xl mx-auto">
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

        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Vertical line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isVisible ? { height: '100%' } : { height: 0 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="absolute left-1/2 top-0 w-1 bg-gradient-to-b from-black to-gray-300 -translate-x-1/2"
          />

          {/* Steps */}
          <div className="space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={itemVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                transition={{ delay: index * 0.08 }}
                className={`flex gap-12 items-stretch min-h-48`}
              >
                {/* Left side - alternating content */}
                {index % 2 === 0 ? (
                  <>
                    <div className="flex-1 flex justify-end pr-12">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.08 + 0.2 }}
                        className="w-full max-w-sm p-8 rounded-xl bg-white border border-gray-200 hover:border-black hover:shadow-xl transition-all duration-300 flex flex-col justify-center"
                      >
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-sm font-semibold text-gray-500">Step {step.number}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                      </motion.div>
                    </div>

                    {/* Center - circle */}
                    <div className="w-1 relative flex justify-center -ml-0.5">
                      <motion.div
                        variants={counterVariants}
                        initial="hidden"
                        animate={isVisible ? "visible" : "hidden"}
                        transition={{ delay: index * 0.08 + 0.1 }}
                        className="absolute top-8 w-16 h-16 flex items-center justify-center"
                      >
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-black to-gray-700 rounded-full"
                            animate={{
                              boxShadow: isVisible ? [
                                '0 0 0 0px rgba(0,0,0,0.2)',
                                '0 0 0 10px rgba(0,0,0,0.08)',
                                '0 0 0 0px rgba(0,0,0,0.2)',
                              ] : '0 0 0 0px rgba(0,0,0,0.2)',
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              delay: index * 0.15,
                            }}
                          />
                          <span className="relative text-white font-bold text-base z-10">{step.number}</span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Right side - empty */}
                    <div className="flex-1 pl-12" />
                  </>
                ) : (
                  <>
                    {/* Left side - empty */}
                    <div className="flex-1 pr-12" />

                    {/* Center - circle */}
                    <div className="w-1 relative flex justify-center -ml-0.5">
                      <motion.div
                        variants={counterVariants}
                        initial="hidden"
                        animate={isVisible ? "visible" : "hidden"}
                        transition={{ delay: index * 0.08 + 0.1 }}
                        className="absolute top-8 w-16 h-16 flex items-center justify-center"
                      >
                        <div className="relative w-16 h-16 flex items-center justify-center">
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-br from-black to-gray-700 rounded-full"
                            animate={{
                              boxShadow: isVisible ? [
                                '0 0 0 0px rgba(0,0,0,0.2)',
                                '0 0 0 10px rgba(0,0,0,0.08)',
                                '0 0 0 0px rgba(0,0,0,0.2)',
                              ] : '0 0 0 0px rgba(0,0,0,0.2)',
                            }}
                            transition={{
                              duration: 2.5,
                              repeat: Infinity,
                              delay: index * 0.15,
                            }}
                          />
                          <span className="relative text-white font-bold text-base z-10">{step.number}</span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Right side - content */}
                    <div className="flex-1 pl-12 flex justify-start">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                        transition={{ delay: index * 0.08 + 0.2 }}
                        className="w-full max-w-sm p-8 rounded-xl bg-white border border-gray-200 hover:border-black hover:shadow-xl transition-all duration-300 flex flex-col justify-center"
                      >
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-sm font-semibold text-gray-500">Step {step.number}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
                      </motion.div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile Timeline */}
        <div className="md:hidden space-y-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              initial="hidden"
              animate={isVisible ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              {/* Circle */}
              <motion.div
                variants={counterVariants}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                transition={{ delay: index * 0.1 + 0.1 }}
                className="flex-shrink-0"
              >
                <div className="relative w-14 h-14 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-black to-gray-700 rounded-full" />
                  <span className="relative text-white font-bold text-sm z-10">{step.number}</span>
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 10 }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className="flex-1 pt-2 pb-6"
              >
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{step.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
