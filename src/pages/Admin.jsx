import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLogin from '../components/admin/AdminLogin'
import AdminLayout from '../components/admin/AdminLayout'
import DashboardOverview from '../components/admin/DashboardOverview'
import ContentManager from '../components/admin/ContentManager'
import ProjectsManager from '../components/admin/ProjectsManager'
import ServicesManager from '../components/admin/ServicesManager'
import TestimonialsManager from '../components/admin/TestimonialsManager'
import MessagesManager from '../components/admin/MessagesManager'
import { initializeLocalStorage, getStoredContent, saveContent } from '../data/defaultContent'

export default function Admin() {
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [content, setContent] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = localStorage.getItem('142media_admin_session')
    if (session) {
      const parsed = JSON.parse(session)
      if (parsed.loggedIn) {
        setIsLoggedIn(true)
      }
    }

    const contentData = initializeLocalStorage()
    setContent(contentData)
    setIsLoading(false)
  }, [])

  const handleLoginSuccess = () => {
    setIsLoggedIn(true)
    const contentData = getStoredContent()
    setContent(contentData)
  }

  const handleLogout = () => {
    localStorage.removeItem('142media_admin_session')
    setIsLoggedIn(false)
    navigate('/')
  }

  const handleSaveContent = (updatedContent) => {
    saveContent(updatedContent)
    setContent(updatedContent)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-300 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isLoggedIn) {
    return <AdminLogin onLoginSuccess={handleLoginSuccess} />
  }

  return (
    <AdminLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      onLogout={handleLogout}
    >
      {content && (
        <>
          {activeTab === 'dashboard' && (
            <DashboardOverview content={content} onSave={handleSaveContent} />
          )}
          {activeTab === 'content' && (
            <ContentManager content={content} onSave={handleSaveContent} />
          )}
          {activeTab === 'projects' && (
            <ProjectsManager content={content} onSave={handleSaveContent} />
          )}
          {activeTab === 'services' && (
            <ServicesManager content={content} onSave={handleSaveContent} />
          )}
          {activeTab === 'testimonials' && (
            <TestimonialsManager content={content} onSave={handleSaveContent} />
          )}
          {activeTab === 'messages' && (
            <MessagesManager />
          )}
        </>
      )}
    </AdminLayout>
  )
}
