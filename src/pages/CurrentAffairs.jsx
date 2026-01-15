import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Calendar, Newspaper, Tag, Download } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { downloadPDF } from '../utils/pdfGenerator'
import { requireAuth, isAdmin } from '../utils/auth'
import './CurrentAffairs.css'

const CurrentAffairs = () => {
  const navigate = useNavigate()
  const { currentAffairs, addCurrentAffair, updateCurrentAffair, deleteCurrentAffair } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingAffair, setEditingAffair] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAdminUser, setIsAdminUser] = useState(false)

  useEffect(() => {
    if (!requireAuth(navigate)) {
      return
    }
    setIsAdminUser(isAdmin())
  }, [navigate])

  const handleAdd = () => {
    setEditingAffair(null)
    setIsModalOpen(true)
  }

  const handleEdit = (affair) => {
    setEditingAffair(affair)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this current affair?')) {
      deleteCurrentAffair(id)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const relevance = formData.get('relevance').split(',').map(r => r.trim()).filter(r => r)
    const affairData = {
      title: formData.get('title'),
      category: formData.get('category'),
      description: formData.get('description'),
      date: formData.get('date'),
      source: formData.get('source'),
      relevance,
      content: formData.get('content')
    }

    if (editingAffair) {
      updateCurrentAffair(editingAffair.id, affairData)
    } else {
      addCurrentAffair(affairData)
    }
    setIsModalOpen(false)
    setEditingAffair(null)
  }

  const filteredAffairs = currentAffairs.filter(affair =>
    affair.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    affair.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    affair.description.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="current-affairs-page">
      <div className="page-header">
        <h1>Current Affairs</h1>
        {isAdminUser && (
          <Button onClick={handleAdd}>
            <Plus size={20} />
            Add Article
          </Button>
        )}
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search current affairs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="affairs-grid">
        {filteredAffairs.map(affair => (
          <Card key={affair.id} className="affair-card">
            <div className="affair-header">
              <h3>{affair.title}</h3>
              <span className="category-badge">{affair.category}</span>
            </div>
            <p className="affair-description">{affair.description}</p>
            <div className="affair-meta">
              <div className="meta-item">
                <Calendar size={16} />
                <span>{affair.date}</span>
              </div>
              <div className="meta-item">
                <Newspaper size={16} />
                <span>{affair.source}</span>
              </div>
            </div>
            <div className="affair-content">
              <p>{affair.content}</p>
            </div>
            <div className="affair-relevance">
              <Tag size={16} />
              <div className="relevance-tags">
                {affair.relevance.map((rel, idx) => (
                  <span key={idx} className="relevance-tag">{rel}</span>
                ))}
              </div>
            </div>
            <div className="affair-actions">
              <Button 
                variant="primary" 
                onClick={() => {
                  const pdfContent = `${affair.title}\n\nCategory: ${affair.category}\nDate: ${affair.date}\nSource: ${affair.source}\n\n${affair.description}\n\n${affair.content}\n\nRelevant for: ${affair.relevance.join(', ')}`
                  downloadPDF(affair.title, pdfContent, 'Current Affairs', affair.category)
                }}
              >
                <Download size={16} />
                Download PDF
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredAffairs.length === 0 && (
        <div className="empty-state">
          <p>No current affairs found. Add your first article to get started!</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingAffair(null)
        }}
        title={editingAffair ? 'Edit Current Affair' : 'Add New Current Affair'}
      >
        <form onSubmit={handleSubmit} className="affair-form">
          <div className="form-group">
            <label>Title *</label>
            <input
              type="text"
              name="title"
              required
              defaultValue={editingAffair?.title || ''}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category *</label>
              <select name="category" required defaultValue={editingAffair?.category || ''}>
                <option value="">Select category</option>
                <option value="Economy">Economy</option>
                <option value="Politics">Politics</option>
                <option value="Science">Science</option>
                <option value="Technology">Technology</option>
                <option value="Education">Education</option>
                <option value="Health">Health</option>
                <option value="Environment">Environment</option>
                <option value="Sports">Sports</option>
                <option value="International">International</option>
              </select>
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input
                type="date"
                name="date"
                required
                defaultValue={editingAffair?.date || new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Source *</label>
            <input
              type="text"
              name="source"
              required
              defaultValue={editingAffair?.source || ''}
              placeholder="The Hindu, Times of India, etc."
            />
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              rows="2"
              required
              defaultValue={editingAffair?.description || ''}
            />
          </div>
          <div className="form-group">
            <label>Content *</label>
            <textarea
              name="content"
              rows="5"
              required
              defaultValue={editingAffair?.content || ''}
            />
          </div>
          <div className="form-group">
            <label>Relevant Exams (comma-separated) *</label>
            <input
              type="text"
              name="relevance"
              required
              defaultValue={editingAffair?.relevance?.join(', ') || ''}
              placeholder="UPSC, SSC, Banking"
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingAffair ? 'Update' : 'Add'} Article
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default CurrentAffairs

