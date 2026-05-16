import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TestimonialsManager({ content, onSave }) {
  const [testimonials, setTestimonials] = useState(content.testimonials || [])
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    clientName: '',
    company: '',
    quote: '',
    imageUrl: '',
  })

  useEffect(() => {
    setTestimonials(content.testimonials || [])
  }, [content.testimonials])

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
      const updated = testimonials.map(t =>
        t.id === editingId ? { ...formData, id: editingId } : t
      )
      setTestimonials(updated)
      onSave({ ...content, testimonials: updated })
    } else {
      const newTestimonial = {
        ...formData,
        id: Date.now().toString(),
      }
      setTestimonials([...testimonials, newTestimonial])
      onSave({ ...content, testimonials: [...testimonials, newTestimonial] })
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      clientName: '',
      company: '',
      quote: '',
      imageUrl: '',
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleEdit = (testimonial) => {
    setFormData(testimonial)
    setEditingId(testimonial.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      const filtered = testimonials.filter(t => t.id !== id)
      setTestimonials(filtered)
      onSave({ ...content, testimonials: filtered })
    }
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Testimonials</h1>
          <p className="text-gray-600">Manage client testimonials and reviews</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
        >
          + Add Testimonial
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
              {editingId ? 'Edit Testimonial' : 'Add New Testimonial'}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Client Name</label>
                  <input
                    type="text"
                    name="clientName"
                    value={formData.clientName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Quote</label>
                <textarea
                  name="quote"
                  value={formData.quote}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                  required
                />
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

      {/* Testimonials List */}
      <div className="space-y-4">
        {testimonials.length === 0 ? (
          <div className="p-8 text-center text-gray-600 bg-gray-50 rounded-lg border border-gray-200">
            No testimonials yet. Add your first testimonial!
          </div>
        ) : (
          testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              layout
              className="p-6 bg-white rounded-lg border border-gray-200 hover:border-gray-400 transition-all"
            >
              <div className="flex gap-4">
                <img
                  src={testimonial.imageUrl}
                  alt={testimonial.clientName}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold">{testimonial.clientName}</h3>
                      <p className="text-sm text-gray-600">{testimonial.company}</p>
                      <p className="text-gray-700 mt-2 italic">"{testimonial.quote}"</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleEdit(testimonial)}
                        className="px-4 py-2 text-sm font-semibold border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(testimonial.id)}
                        className="px-4 py-2 text-sm font-semibold text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}
