import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  const pillars = [
    {
      icon: '🎨',
      title: 'Creative Excellence',
      description: 'We push creative boundaries with innovative design, compelling storytelling, and cutting-edge production techniques.',
    },
    {
      icon: '⚡',
      title: 'Strategic Thinking',
      description: 'Every project is rooted in strategy. We align creative vision with business objectives to drive measurable results.',
    },
    {
      icon: '🤝',
      title: 'Partnership Mindset',
      description: 'We treat every client as a true partner, invested in their success and committed to long-term growth.',
    },
    {
      icon: '✨',
      title: 'Attention to Detail',
      description: 'Excellence is in the details. We obsess over every pixel, frame, and interaction to deliver perfection.',
    },
  ]

  const businessModels = [
    {
      title: 'Project-Based Services',
      description: 'One-off projects from concept to completion. Perfect for campaigns, product launches, and special initiatives.',
      services: ['Video Production', 'Motion Graphics', 'Photography', 'Visual Effects'],
    },
    {
      title: 'Retainer Partnerships',
      description: 'Ongoing monthly partnerships for consistent content creation and brand management. Ideal for sustained growth.',
      services: ['Content Calendar', 'Regular Deliverables', 'Brand Consistency', 'Scalable Production'],
    },
    {
      title: 'Full Creative Direction',
      description: 'End-to-end creative strategy and execution. We become your in-house creative team.',
      services: ['Brand Strategy', 'Creative Direction', 'Multi-Channel Campaigns', 'Team Integration'],
    },
  ]

  const values = [
    {
      title: 'Authenticity',
      description: 'We create work that feels genuine and resonates with audiences on a human level.',
    },
    {
      title: 'Innovation',
      description: 'We stay ahead of trends and constantly explore new techniques and technologies.',
    },
    {
      title: 'Excellence',
      description: 'Quality is non-negotiable. We deliver nothing less than our best work.',
    },
    {
      title: 'Collaboration',
      description: 'Great work happens through open communication, diverse perspectives, and shared vision.',
    },
  ]

  const team = [
    {
      name: 'Alex Johnson',
      role: 'Creative Director',
      bio: 'Visionary storyteller with 10+ years in motion graphics and video production.',
      expertise: ['Creative Direction', 'Video Production', 'Art Direction'],
    },
    {
      name: 'Maria Rodriguez',
      role: 'Strategy & Brand Lead',
      bio: 'Strategic thinker passionate about building authentic brand narratives.',
      expertise: ['Brand Strategy', 'Positioning', 'Campaign Planning'],
    },
    {
      name: 'James Chen',
      role: 'Lead Cinematographer',
      bio: 'Award-winning cinematographer specializing in cinematic visual storytelling.',
      expertise: ['Cinematography', 'Color Grading', 'Camera Operation'],
    },
    {
      name: 'Sofia Martinez',
      role: 'Motion Graphics Designer',
      bio: 'Innovative motion designer creating captivating animated experiences.',
      expertise: ['Motion Design', 'Animation', 'Visual Effects'],
    },
    {
      name: 'David Park',
      role: 'Producer & Project Manager',
      bio: 'Detail-oriented producer ensuring seamless execution across all projects.',
      expertise: ['Project Management', 'Production', 'Client Relations'],
    },
    {
      name: 'Emma Thompson',
      role: 'Designer & Art Director',
      bio: 'Creative designer focused on compelling visual aesthetics and brand identity.',
      expertise: ['Graphic Design', 'UI/UX', 'Visual Design'],
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
            <h1 className="text-6xl md:text-7xl font-bold mb-6">About 14-2 Media</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
              We're a creative powerhouse transforming brands through compelling visual storytelling and innovative production.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Founded with a passion for creative excellence, 14-2 Media emerged from a simple belief: great brands deserve great stories.
                  </p>
                  <p>
                    Over the past 5+ years, we've evolved from a small creative studio into a full-service production house, partnering with 20+ brands and completing 50+ projects that have set new standards in the industry.
                  </p>
                  <p>
                    Today, our diverse team of designers, directors, strategists, and technologists work together to create experiences that inspire, engage, and convert.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-black/10 to-transparent rounded-2xl"></div>
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center text-6xl">
                  🎬
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Pillars */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Four Pillars</h2>
            <p className="text-xl text-gray-600">The foundation of everything we do</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={itemVariants}
                className="bg-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="text-5xl mb-4">{pillar.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{pillar.title}</h3>
                <p className="text-gray-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Business Models */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
            <p className="text-xl text-gray-600">Flexible models designed for your needs</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {businessModels.map((model) => (
              <motion.div
                key={model.title}
                variants={itemVariants}
                className="bg-gradient-to-br from-black to-gray-900 text-white p-8 rounded-2xl"
              >
                <h3 className="text-2xl font-bold mb-4">{model.title}</h3>
                <p className="text-gray-200 mb-6 leading-relaxed">{model.description}</p>
                <ul className="space-y-2">
                  {model.services.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm">
                      <span className="text-yellow-400">✓</span>
                      {service}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-50">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">Guiding principles that shape our culture</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                className="p-8 border-l-4 border-black bg-white"
              >
                <h3 className="text-2xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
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
            className="grid md:grid-cols-4 gap-8 text-center"
          >
            {[
              { number: '50+', label: 'Projects' },
              { number: '20+', label: 'Brand Partners' },
              { number: '5+', label: 'Years Active' },
              { number: '100%', label: 'Satisfaction' },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
              >
                <p className="text-5xl md:text-6xl font-bold mb-2">{stat.number}</p>
                <p className="text-gray-400 font-semibold uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="section-padding bg-white">
        <div className="container-wide max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">The talented minds behind every project</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.name}
                variants={itemVariants}
                className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-black to-gray-800 rounded-full mb-4 flex items-center justify-center text-white text-2xl font-bold">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">{member.role}</p>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">{member.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-black text-white text-xs font-semibold rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Create Something Great?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Let's talk about your next project and how we can help bring your vision to life.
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
