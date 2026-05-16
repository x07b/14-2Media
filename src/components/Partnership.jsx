import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function Partnership() {
  const { ref, isVisible } = useIntersectionObserver()

  const partners = [
    {
      name: 'Diwan Sport',
      logo: 'https://cdn.builder.io/api/v1/image/assets%2F1c1b24277d434648893df62697204a40%2Fefdbd3f051d143aa9ecea4f4306998bd?format=webp&width=800&height=1200',
      category: 'Sports Media',
      isImage: true,
    },
    {
      name: 'Tounesna',
      logo: 'https://cdn.builder.io/api/v1/image/assets%2F1c1b24277d434648893df62697204a40%2F710f5089cae54028b99956f85aad0415?format=webp&width=800&height=1200',
      category: 'Digital Platform',
      isImage: true,
    },
    {
      name: 'Digital Innovation',
      logo: '💡',
      category: 'Technology',
    },
    {
      name: 'Creative Studios',
      logo: '🎬',
      category: 'Production',
    },
    {
      name: 'Strategic Partners',
      logo: '🤝',
      category: 'Partnerships',
    },
    {
      name: 'Media Solutions',
      logo: '📡',
      category: 'Distribution',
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
    <section id="partnership" className="section-padding canvas" ref={ref}>
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our Partners
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            We collaborate with industry leaders to deliver exceptional creative solutions. Together, we create magic.
          </p>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6 mb-20"
        >
          {partners.map((partner) => (
            <motion.div
              key={partner.name}
              variants={itemVariants}
              className="group"
            >
              <div className="relative p-6 md:p-8 bg-gray-50 rounded-xl border border-gray-200 hover:border-black hover:shadow-lg hover:-translate-y-2 transition-all duration-300 flex flex-col items-center justify-center aspect-square cursor-pointer">
                {partner.isImage ? (
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="h-20 md:h-24 object-contain mb-3 group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="text-4xl md:text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {partner.logo}
                  </div>
                )}
                <h3 className="text-center text-xs md:text-sm font-bold text-black">
                  {partner.name}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{partner.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Partnership Benefits Section */}
        <div className="bg-gradient-to-r from-black to-gray-800 text-white rounded-3xl p-8 md:p-12 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Benefit 1 */}
            <div className="text-center">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">Strategic Alignment</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                We partner with brands that share our vision for creative excellence and innovation.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Accelerated Growth</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Our partnerships amplify reach and create synergies that drive mutual business growth.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="text-center">
              <div className="text-5xl mb-4">🌟</div>
              <h3 className="text-xl font-bold mb-2">Shared Excellence</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Together, we deliver world-class creative solutions that exceed expectations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Partnership CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center"
        >
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Interested in Partnering?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's explore how we can collaborate to create something remarkable for your brand.
          </p>
          <button className="btn-primary">
            Explore Partnership Opportunities
          </button>
        </motion.div>
      </div>
    </section>
  )
}
