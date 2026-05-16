import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ServicesManager({ content, onSave }) {
  const [services, setServices] = useState(content.services || [])
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    icon: 'video',
  })

  useEffect(() => {
    setServices(content.services || [])
  }, [content.services])

  const iconOptions = [
    { value: 'video', label: 'Video' },
    { value: 'camera', label: 'Camera' },
    { value: 'sparkles', label: 'Sparkles' },
    { value: 'phone', label: 'Phone' },
    { value: 'film', label: 'Film' },
    { value: 'layers', label: 'Layers' },
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (editingId) {
      const updated = services.map(s =>
        s.id === editingId ? { ...formData, id: editingId } : s
      )
      setServices(updated)
      onSave({ ...content, services: updated })
    } else {
      const newService = {
        ...formData,
        id: Date.now().toString(),
      }
      setServices([...services, newService])
      onSave({ ...content, services: [...services, newService] })
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      icon: 'video',
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (service) => {
    setFormData(service)
    setEditingId(service.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this service?')) {
      const filtered = services.filter(s => s.id !== id)
      setServices(filtered)
      onSave({ ...content, services: filtered })
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Services</h1>
          <p className="text-gray-600">Manage your service offerings</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
        >
          + Add Service
        </button>
      </div>

      {/* Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-8 p-6 bg-white rounded-lg border border-gray-200"
          >
            <h2 className="text-xl font-bold mb-6">
              {editingId ? 'Edit Service' : 'Add New Service'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="e.g. Video Production"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Icon</label>
                <select
                  name="icon"
                  value={formData.icon}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                >
                  {iconOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  className="px-6 py-2 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
                >
                  {editingId ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Services List */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.length === 0 ? (
          <div className="md:col-span-2 lg:col-span-3 p-8 text-center text-gray-600 bg-gray-50 rounded-lg border border-gray-200">
            No services yet. Create your first service!
          </div>
        ) : (
          services.map((service) => (
            <motion.div
              key={service.id}
              layout
              className="p-6 bg-white rounded-lg border border-gray-200 hover:border-gray-400 transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold mb-2">{service.title}</h3>
                <p className="text-sm text-gray-700 mb-3">{service.description}</p>
                <p className="text-xs text-gray-500">Icon: {service.icon}</p>
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(service)}
                  className="flex-1 px-4 py-2 text-sm font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="flex-1 px-4 py-2 text-sm font-semibold text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
