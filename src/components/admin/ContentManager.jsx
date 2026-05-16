import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ContentManager({ content, onSave }) {
  const [formData, setFormData] = useState(content)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    setFormData(content)
  }, [content])

  const handleChange = (section, field, value) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value,
      },
    })
  }

  const handleSocialChange = (platform, value) => {
    setFormData({
      ...formData,
      socialLinks: {
        ...formData.socialLinks,
        [platform]: value,
      },
    })
  }

  const handleImageUpload = (section, file) => {
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        handleChange(section, 'image', reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = (section) => {
    handleChange(section, 'image', '')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Content Management</h1>
        <p className="text-gray-600">Edit website content and settings</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-lg border border-gray-200"
        >
          <h2 className="text-xl font-bold mb-6">Hero Section</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Headline</label>
              <input
                type="text"
                value={formData.hero?.headline || ''}
                onChange={(e) => handleChange('hero', 'headline', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Subheadline</label>
              <textarea
                value={formData.hero?.subheadline || ''}
                onChange={(e) => handleChange('hero', 'subheadline', e.target.value)}
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Hero Image</label>
              {formData.hero?.image && (
                <div className="mb-4 relative inline-block">
                  <img
                    src={formData.hero.image}
                    alt="Hero preview"
                    className="max-w-xs h-auto rounded-lg border border-gray-300"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage('hero')}
                    className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-sm hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              )}
              <div className="space-y-3">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload('hero', e.target.files?.[0])}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
                <p className="text-xs text-gray-500">or paste an image URL below</p>
                <input
                  type="url"
                  value={formData.hero?.image || ''}
                  onChange={(e) => handleChange('hero', 'image', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-lg border border-gray-200"
        >
          <h2 className="text-xl font-bold mb-6">About Section</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Heading</label>
              <input
                type="text"
                value={formData.about?.heading || ''}
                onChange={(e) => handleChange('about', 'heading', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Paragraph</label>
              <textarea
                value={formData.about?.paragraph || ''}
                onChange={(e) => handleChange('about', 'paragraph', e.target.value)}
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-lg border border-gray-200"
        >
          <h2 className="text-xl font-bold mb-6">Contact Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                value={formData.contact?.email || ''}
                onChange={(e) => handleChange('contact', 'email', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Phone</label>
              <input
                type="tel"
                value={formData.contact?.phone || ''}
                onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-6 rounded-lg border border-gray-200"
        >
          <h2 className="text-xl font-bold mb-6">Social Media Links</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(formData.socialLinks || {}).map(([platform, url]) => (
              <div key={platform}>
                <label className="block text-sm font-semibold mb-2 capitalize">
                  {platform}
                </label>
                <input
                  type="url"
                  value={url || ''}
                  onChange={(e) => handleSocialChange(platform, e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-4"
        >
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white rounded-lg font-semibold hover:bg-gray-900 transition-colors"
          >
            Save Changes
          </button>
          {saved && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-green-600 font-semibold"
            >
              ✓ Saved successfully!
            </motion.span>
          )}
        </motion.div>
      </form>
    </div>
  )
}
