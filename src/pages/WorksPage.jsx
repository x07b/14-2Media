import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function WorksPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const works = [
    {
      id: 1,
      title: 'Motion Graphics Campaign',
      category: 'motion',
      year: 2024,
      featured: true,
      image: 'https://images.unsplash.com/photo-1611339555312-e607c04352fa?w=800&h=600&fit=crop',
      description: 'Dynamic motion graphics series for a tech startup\'s product launch campaign.',
      details: 'Created 15+ animated sequences showcasing product features with seamless transitions.',
    },
    {
      id: 2,
      title: 'Brand Documentary',
      category: 'video',
      year: 2024,
      featured: true,
      image: 'https://images.unsplash.com/photo-1533050487297-86b450e76ece?w=800&h=600&fit=crop',
      description: 'Cinematic brand story documentary showcasing company values and culture.',
      details: '15-minute documentary film with professional color grading and sound design.',
    },
    {
      id: 3,
      title: 'Commercial Photography Series',
      category: 'photography',
      year: 2024,
      featured: true,
      image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=800&h=600&fit=crop',
      description: 'High-end product and lifestyle photography for luxury brand.',
      details: '120+ edited photos across product, lifestyle, and environmental categories.',
    },
    {
      id: 4,
      title: 'Social Media Campaign',
      category: 'design',
      year: 2024,
      featured: false,
      image: 'https://images.unsplash.com/photo-1507238691854-563bff90e537?w=800&h=600&fit=crop',
      description: 'Comprehensive social media visual identity for e-commerce brand.',
      details: 'Designed 50+ unique social posts with consistent brand language.',
    },
    {
      id: 5,
      title: 'Corporate Event Video',
      category: 'video',
      year: 2023,
      featured: false,
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=600&fit=crop',
      description: 'Multi-camera shoot and edit of annual corporate conference.',
      details: 'Captured 8-hour event with 4 cameras, edited into highlight reel.',
    },
    {
      id: 6,
      title: 'Web Animation Suite',
      category: 'motion',
      year: 2023,
      featured: false,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      description: 'Interactive web animations for SaaS platform redesign.',
      details: 'Developed 25+ micro-interactions and page transition animations.',
    },
    {
      id: 7,
      title: 'Music Video Production',
      category: 'video',
      year: 2023,
      featured: true,
      image: 'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=800&h=600&fit=crop',
      description: 'Cinematic music video with creative direction and VFX.',
      details: 'Shot on RED cinema camera with custom visual effects.',
    },
    {
      id: 8,
      title: 'Brand Identity Design',
      category: 'design',
      year: 2023,
      featured: false,
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
      description: 'Complete brand identity system including logo and guidelines.',
      details: 'Comprehensive brand guide covering 50+ assets and use cases.',
    },
    {
      id: 9,
      title: 'Product Launch Campaign',
      category: 'motion',
      year: 2023,
      featured: true,
      image: 'https://images.unsplash.com/photo-1606986628025-35d57e735ae0?w=800&h=600&fit=crop',
      description: '360° integrated campaign with video, graphics, and photography.',
      details: 'Multi-platform campaign reaching 2M+ impressions.',
    },
  ]

  const categories = [
    { id: 'all', label: 'All Works' },
    { id: 'video', label: 'Video Production' },
    { id: 'motion', label: 'Motion Graphics' },
    { id: 'photography', label: 'Photography' },
    { id: 'design', label: 'Design' },
  ]

  const filteredWorks = selectedCategory === 'all'
    ? works
    : works.filter(work => work.category === selectedCategory)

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
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-wide max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Our Works</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of creative projects spanning video production, motion graphics, photography, and design.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-black text-white'
                    : 'bg-gray-100 text-black hover:bg-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>

          {/* Works Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredWorks.map((work) => (
              <motion.div
                key={work.id}
                variants={itemVariants}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl bg-gray-200 aspect-square mb-4">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {work.featured && (
                    <div className="absolute top-4 right-4 px-4 py-2 bg-black text-white text-xs font-bold rounded-full">
                      FEATURED
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-white">
                      <p className="font-semibold mb-2">View Details</p>
                      <p className="text-sm">Click to explore</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-gray-600 transition-colors">
                    {work.title}
                  </h3>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">
                      {categories.find(c => c.id === work.category)?.label}
                    </span>
                    <span className="text-sm text-gray-500">{work.year}</span>
                  </div>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{work.description}</p>
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500">{work.details}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-wide max-w-5xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 text-center"
          >
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '20+', label: 'Satisfied Clients' },
              { number: '5+', label: 'Years in Industry' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
              >
                <p className="text-5xl md:text-6xl font-bold mb-2">{stat.number}</p>
                <p className="text-gray-400 font-semibold uppercase tracking-wide text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's discuss how we can bring your creative vision to life.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
            >
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
