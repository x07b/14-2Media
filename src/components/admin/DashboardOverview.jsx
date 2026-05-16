import { useState } from 'react'
import { motion } from 'framer-motion'

export default function DashboardOverview({ content, onSave }) {
  const [exportSuccess, setExportSuccess] = useState(false)
  const stats = [
    {
      label: 'Total Projects',
      value: content.projects?.length || 0,
      icon: '🎬',
      color: 'bg-blue-50',
    },
    {
      label: 'Total Services',
      value: content.services?.length || 0,
      icon: '⚙️',
      color: 'bg-purple-50',
    },
    {
      label: 'Testimonials',
      value: content.testimonials?.length || 0,
      icon: '⭐',
      color: 'bg-yellow-50',
    },
    {
      label: 'Last Updated',
      value: new Date().toLocaleDateString(),
      icon: '📅',
      color: 'bg-gray-50',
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
      transition: { duration: 0.4 },
    },
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome to your 14-2 Media admin panel</p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className={`${stat.color} p-6 rounded-lg border border-gray-200 hover:border-gray-400 transition-all`}
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-4xl">{stat.icon}</span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4 }}
        className="mt-12 p-6 bg-gray-50 rounded-lg border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-4">Quick Info</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Contact Email</p>
            <p className="font-semibold">{content.contact?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Contact Phone</p>
            <p className="font-semibold">{content.contact?.phone}</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="mt-8 p-6 bg-white rounded-lg border border-gray-200"
      >
        <h2 className="text-xl font-bold mb-4">Data Management</h2>
        <p className="text-sm text-gray-600 mb-4">
          Export or import your content data as a backup
        </p>
        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => {
              const dataStr = JSON.stringify(content, null, 2)
              const dataBlob = new Blob([dataStr], { type: 'application/json' })
              const url = URL.createObjectURL(dataBlob)
              const link = document.createElement('a')
              link.href = url
              link.download = `142media-content-${new Date().toISOString().split('T')[0]}.json`
              document.body.appendChild(link)
              link.click()
              document.body.removeChild(link)
              URL.revokeObjectURL(url)
              setExportSuccess(true)
              setTimeout(() => setExportSuccess(false), 2000)
            }}
            className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors text-sm"
          >
            📥 Export Data
          </button>
          <label className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg font-semibold hover:bg-gray-300 transition-colors text-sm cursor-pointer">
            📤 Import Data
            <input
              type="file"
              accept=".json"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) {
                  const reader = new FileReader()
                  reader.onload = (event) => {
                    try {
                      const imported = JSON.parse(event.target?.result)
                      onSave(imported)
                      setExportSuccess(true)
                      setTimeout(() => setExportSuccess(false), 2000)
                    } catch (err) {
                      alert('Invalid JSON file')
                    }
                  }
                  reader.readAsText(file)
                }
              }}
            />
          </label>
          {exportSuccess && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-green-600 font-semibold"
            >
              ✓ Success!
            </motion.span>
          )}
        </div>
      </motion.div>
    </div>
  )
}
