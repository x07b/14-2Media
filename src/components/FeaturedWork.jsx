import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function FeaturedWork() {
  const { ref, isVisible } = useIntersectionObserver()

  const works = [
    {
      title: 'Motion Design Series',
      category: 'Motion Graphics',
      description: 'Stunning animated sequences and visual effects',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
    },
    {
      title: 'Brand Identity Evolution',
      category: 'Branding',
      description: 'Complete visual identity redesign and brand guidelines',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    },
    {
      title: 'Product Launch Campaign',
      category: 'Video Production',
      description: 'Cinematic launch campaign across multiple platforms',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    },
    {
      title: 'Cinematic Commercial',
      category: 'Cinematography',
      description: 'High-end commercial production with premium cinematography',
      image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?w=800&h=600&fit=crop',
    },
    {
      title: 'Social Media Strategy',
      category: 'Content Strategy',
      description: 'Strategic content creation and community engagement',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=600&fit=crop',
    },
    {
      title: 'Post-Production Excellence',
      category: 'Post-Production',
      description: 'Color grading, sound design, and final mastering',
      image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=800&h=600&fit=crop',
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
    <section id="work" className="section-padding canvas" ref={ref}>
      <div className="container-wide max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured Work
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            A showcase of our latest projects and creative endeavors.
          </p>
        </motion.div>

        {/* Card Showcase Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {works && works.map((work) => (
            <motion.div
              key={work.title}
              variants={itemVariants}
              className="group h-full"
            >
              <div className="relative overflow-hidden rounded-2xl h-full bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 flex flex-col hover:border-gray-200">
                {/* Image Container */}
                <div className="relative w-full h-56 overflow-hidden bg-gray-200">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                </div>

                {/* Content Container */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest font-semibold mb-3">
                      {work.category}
                    </p>
                    <h3 className="text-xl font-bold text-black mb-2 group-hover:text-gray-700 transition-colors duration-300">
                      {work.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed group-hover:text-gray-800 transition-colors duration-300">
                      {work.description}
                    </p>
                  </div>

                  {/* View More Link */}
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-black group-hover:gap-3 transition-all duration-300">
                      View Project
                      <span className="text-lg">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
