import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function ServicesPage() {
  const services = [
    {
      title: 'Video Production',
      description: 'Cinematic storytelling that captures the essence of your brand with professional cinematography and editing.',
      icon: '🎬',
      details: 'From concept to final cut, we create compelling video content that resonates with your audience across all platforms.',
    },
    {
      title: 'Photography',
      description: 'High-end product and lifestyle photography that elevates your brand visual identity.',
      icon: '📸',
      details: 'Professional photography sessions with expert lighting, composition, and post-production for stunning results.',
    },
    {
      title: 'Motion Graphics',
      description: 'Dynamic animations and motion design that bring your message to life with stunning visual effects.',
      icon: '✨',
      details: 'Eye-catching animated sequences and motion design that enhance your message and boost engagement.',
    },
    {
      title: 'Social Media Content',
      description: 'Scroll-stopping content optimized for every platform and audience engagement.',
      icon: '📱',
      details: 'Platform-specific content creation designed to maximize reach, engagement, and conversion.',
    },
    {
      title: 'Brand Films',
      description: 'Compelling brand narratives that connect emotionally with your target audience.',
      icon: '🎥',
      details: 'Full-production brand documentaries and narrative films that tell your story authentically.',
    },
    {
      title: 'Post-Production',
      description: 'Color grading, sound design, and VFX that polish your content to perfection.',
      icon: '🎞️',
      details: 'Professional color grading, audio design, visual effects, and editing to take your content to the next level.',
    },
  ]

  const packages = [
    {
      name: 'Starter',
      price: 'Custom',
      description: 'Perfect for small projects and emerging brands',
      features: [
        'Single project scope',
        'Professional production',
        'Basic post-production',
        'Delivery in 2-3 weeks',
        'Unlimited revisions',
      ],
    },
    {
      name: 'Professional',
      price: 'Custom',
      description: 'Ideal for growing businesses needing consistent content',
      features: [
        'Multi-project scope',
        'Advanced post-production',
        'Color grading & sound design',
        'Priority turnaround',
        'Monthly strategy calls',
        'Content calendar planning',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Full-service partnership for established brands',
      features: [
        'Unlimited projects',
        'Full creative direction',
        'Custom VFX & animation',
        'Dedicated team assignment',
        'Weekly strategy sessions',
        'Content management',
      ],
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
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-40 pb-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container-wide max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A complete suite of creative solutions tailored to amplify your brand and drive results.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-lg hover:border-gray-400 transition-all"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <p className="text-sm text-gray-500 border-t border-gray-200 pt-4">
                  {service.details}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service Process */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">How we bring your vision to life</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6"
          >
            {[
              {
                step: '01',
                title: 'Discovery',
                description: 'We dive deep into understanding your brand, goals, and target audience.',
              },
              {
                step: '02',
                title: 'Strategy',
                description: 'Develop a comprehensive creative strategy aligned with your objectives.',
              },
              {
                step: '03',
                title: 'Production',
                description: 'Execute the plan with precision using cutting-edge equipment and techniques.',
              },
              {
                step: '04',
                title: 'Delivery',
                description: 'Polish and deliver exceptional results that exceed expectations.',
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={itemVariants}
                className="relative"
              >
                <div className="p-6 bg-white rounded-2xl border border-gray-200 text-center">
                  <div className="text-4xl font-bold text-gray-200 mb-2">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
                {item.step !== '04' && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-8 h-8 bg-black rounded-full flex items-center justify-center text-white text-xs font-bold">
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Flexible Packages</h2>
            <p className="text-xl text-gray-600">Choose the service model that works for you</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                variants={itemVariants}
                className={`rounded-2xl p-8 transition-all ${
                  pkg.featured
                    ? 'bg-black text-white border-2 border-black shadow-xl scale-105'
                    : 'bg-gray-50 border border-gray-200'
                }`}
              >
                {pkg.featured && (
                  <div className="mb-4 inline-block px-3 py-1 bg-yellow-400 text-black text-xs font-bold rounded-full">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <div className={`text-3xl font-bold mb-2 ${pkg.featured ? 'text-white' : 'text-black'}`}>
                  {pkg.price}
                </div>
                <p className={`text-sm mb-6 ${pkg.featured ? 'text-gray-200' : 'text-gray-600'}`}>
                  {pkg.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <span className={pkg.featured ? 'text-yellow-400' : 'text-black'}>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-white text-black hover:bg-gray-100'
                      : 'bg-black text-white hover:bg-gray-900'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-black text-white">
        <div className="container-wide max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Content?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss which service package works best for your creative goals.
            </p>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
