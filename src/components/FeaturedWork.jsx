import { motion } from 'framer-motion'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

export default function FeaturedWork() {
  const { ref, isVisible } = useIntersectionObserver()

  const works = [
    {
      title: 'Brand Identity Evolution',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    },
    {
      title: 'Product Launch Campaign',
      category: 'Video Production',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop',
    },
    {
      title: 'Cinematic Commercial',
      category: 'Cinematography',
      image: 'https://images.unsplash.com/photo-1533228100845-08145b01de14?w=800&h=600&fit=crop',
    },
    {
      title: 'Motion Design Series',
      category: 'Motion Graphics',
      image: 'https://images.unsplash.com/photo-1559028615-cd4628902d4a?w=800&h=600&fit=crop',
    },
    {
      title: 'Social Media Strategy',
      category: 'Content Strategy',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=600&fit=crop',
    },
    {
      title: 'Post-Production Excellence',
      category: 'Post-Production',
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
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured Work
          </h2>
          <p className="text-base md:text-lg text-gray-600">
            A showcase of our latest projects and creative endeavors.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {works.map((work) => (
            <motion.div
              key={work.title}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4 bg-gray-200 aspect-square shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-300">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-medium">
                  {work.category}
                </p>
                <h3 className="text-lg font-bold group-hover:text-gray-600 transition-colors">
                  {work.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
