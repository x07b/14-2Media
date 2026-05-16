import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function MessagesManager() {
  const [messages, setMessages] = useState([])
  const [selectedStatus, setSelectedStatus] = useState('all')

  useEffect(() => {
    const stored = localStorage.getItem('142media_messages')
    if (stored) {
      setMessages(JSON.parse(stored))
    }
  }, [])

  const handleStatusChange = (messageId, newStatus) => {
    const updated = messages.map(msg =>
      msg.id === messageId ? { ...msg, status: newStatus } : msg
    )
    setMessages(updated)
    localStorage.setItem('142media_messages', JSON.stringify(updated))
  }

  const handleDelete = (messageId) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const filtered = messages.filter(msg => msg.id !== messageId)
      setMessages(filtered)
      localStorage.setItem('142media_messages', JSON.stringify(filtered))
    }
  }

  const filteredMessages = selectedStatus === 'all'
    ? messages
    : messages.filter(msg => msg.status === selectedStatus)

  const stats = {
    new: messages.filter(m => m.status === 'new').length,
    read: messages.filter(m => m.status === 'read').length,
    archived: messages.filter(m => m.status === 'archived').length,
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Messages</h1>
        <p className="text-gray-600">Manage contact form submissions</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="p-4 bg-blue-50 rounded-lg border border-blue-200"
        >
          <p className="text-sm text-gray-600">New Messages</p>
          <p className="text-3xl font-bold">{stats.new}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="p-4 bg-green-50 rounded-lg border border-green-200"
        >
          <p className="text-sm text-gray-600">Read Messages</p>
          <p className="text-3xl font-bold">{stats.read}</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-4 bg-gray-50 rounded-lg border border-gray-200"
        >
          <p className="text-sm text-gray-600">Archived Messages</p>
          <p className="text-3xl font-bold">{stats.archived}</p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="mb-8 flex gap-2 flex-wrap">
        {['all', 'new', 'read', 'archived'].map(status => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors capitalize ${
              selectedStatus === status
                ? 'bg-black text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Messages List */}
      <div className="space-y-4">
        {filteredMessages.length === 0 ? (
          <div className="p-8 text-center text-gray-600 bg-gray-50 rounded-lg border border-gray-200">
            No messages {selectedStatus !== 'all' ? `with status "${selectedStatus}"` : 'yet'}
          </div>
        ) : (
          filteredMessages.map((message, idx) => (
            <motion.div
              key={message.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`p-6 rounded-lg border transition-all ${
                message.status === 'new'
                  ? 'bg-blue-50 border-blue-200'
                  : message.status === 'read'
                  ? 'bg-white border-gray-200'
                  : 'bg-gray-50 border-gray-200 opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-bold text-lg">{message.name}</h3>
                  <p className="text-sm text-gray-600">{message.email}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(message.timestamp).toLocaleString()}
                  </p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                  message.status === 'new'
                    ? 'bg-blue-200 text-blue-800'
                    : message.status === 'read'
                    ? 'bg-green-200 text-green-800'
                    : 'bg-gray-300 text-gray-800'
                }`}>
                  {message.status}
                </span>
              </div>

              {message.subject && (
                <p className="font-semibold mb-2">{message.subject}</p>
              )}
              <p className="text-gray-700 mb-4 whitespace-pre-wrap">{message.message}</p>

              <div className="flex gap-2 flex-wrap">
                {message.status !== 'read' && (
                  <button
                    onClick={() => handleStatusChange(message.id, 'read')}
                    className="px-4 py-2 text-sm font-semibold bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
                  >
                    Mark as Read
                  </button>
                )}
                {message.status !== 'archived' && (
                  <button
                    onClick={() => handleStatusChange(message.id, 'archived')}
                    className="px-4 py-2 text-sm font-semibold bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                  >
                    Archive
                  </button>
                )}
                <button
                  onClick={() => handleDelete(message.id)}
                  className="px-4 py-2 text-sm font-semibold text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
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
