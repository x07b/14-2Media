import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AdminLayout({ children, activeTab, onTabChange, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'content', label: 'Content', icon: '✍️' },
    { id: 'projects', label: 'Projects', icon: '🎬' },
    { id: 'services', label: 'Services', icon: '⚙️' },
    { id: 'testimonials', label: 'Testimonials', icon: '⭐' },
    { id: 'messages', label: 'Messages', icon: '💬' },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* Sidebar */}
      <motion.aside
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="bg-black text-white border-r border-gray-800 overflow-hidden transition-all flex flex-col fixed h-screen left-0 top-0 z-50"
      >
        <div className="p-6 flex items-center justify-between border-b border-gray-800">
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xs font-bold text-black">14-2</span>
                </div>
                <h1 className="text-xl font-bold">Media</h1>
              </motion.div>
            )}
          </AnimatePresence>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-900 rounded-lg transition-colors"
          >
            {sidebarOpen ? '←' : '→'}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === tab.id
                  ? 'bg-white text-black'
                  : 'hover:bg-gray-900 text-white'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-medium"
                  >
                    {tab.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </nav>

        <div className="mt-auto p-4 border-t border-gray-800">
          <button
            onClick={onLogout}
            className="w-full px-4 py-2 bg-red-900 hover:bg-red-800 rounded-lg transition-colors text-sm font-medium"
          >
            {sidebarOpen ? 'Logout' : '⌗'}
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main
        className="min-h-screen overflow-auto transition-all"
        style={{ marginLeft: sidebarOpen ? 280 : 80 }}
      >
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="p-6 md:p-8 max-w-7xl mx-auto"
        >
          {children}
        </motion.div>
      </main>
    </div>
  )
}
