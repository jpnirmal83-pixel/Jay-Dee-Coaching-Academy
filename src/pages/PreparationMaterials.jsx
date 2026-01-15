import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Download, FileText, Book } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { downloadPDF } from '../utils/pdfGenerator'
import { requireAuth, isAdmin } from '../utils/auth'
import './PreparationMaterials.css'

const PreparationMaterials = () => {
  const navigate = useNavigate()
  const { preparationMaterials, exams, addPreparationMaterial, updatePreparationMaterial, deletePreparationMaterial } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMaterial, setEditingMaterial] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAdminUser, setIsAdminUser] = useState(false)

  useEffect(() => {
    if (!requireAuth(navigate)) {
      return
    }
    setIsAdminUser(isAdmin())
  }, [navigate])

  const handleAdd = () => {
    setEditingMaterial(null)
    setIsModalOpen(true)
  }

  const handleEdit = (material) => {
    setEditingMaterial(material)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this material?')) {
      deletePreparationMaterial(id)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const examId = formData.get('examId')
    const exam = exams.find(e => e.id === examId)
      const materialData = {
        examId,
        examName: exam?.name || '',
        title: formData.get('title'),
        type: formData.get('type'),
        subject: formData.get('subject'),
        description: formData.get('description'),
        content: formData.get('content') || formData.get('description'),
        link: formData.get('link'),
        dateAdded: formData.get('dateAdded') || new Date().toISOString().split('T')[0]
      }

    if (editingMaterial) {
      updatePreparationMaterial(editingMaterial.id, materialData)
    } else {
      addPreparationMaterial(materialData)
    }
    setIsModalOpen(false)
    setEditingMaterial(null)
  }

  const filteredMaterials = preparationMaterials.filter(material =>
    material.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.examName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.subject.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="materials-page">
      <div className="page-header">
        <h1>Preparation Materials</h1>
        {isAdminUser && (
          <Button onClick={handleAdd}>
            <Plus size={20} />
            Add Material
          </Button>
        )}
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search materials..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="materials-grid">
        {filteredMaterials.map(material => (
          <Card key={material.id} className="material-card">
            <div className="material-header">
              <div className="material-icon">
                {material.type === 'PDF' ? <FileText size={24} /> : <Book size={24} />}
              </div>
              <div className="material-type-badge">
                {material.type}
              </div>
            </div>
            <h3>{material.title}</h3>
            <div className="material-exam">
              <Book size={16} />
              <span>{material.examName}</span>
            </div>
            <p className="material-description">{material.description}</p>
            <div className="material-info">
              <div className="info-item">
                <strong>Subject:</strong> {material.subject}
              </div>
              <div className="info-item">
                <strong>Added:</strong> {material.dateAdded}
              </div>
            </div>
            <div className="material-actions">
              <Button 
                variant="primary" 
                onClick={() => {
                  if (material.content) {
                    downloadPDF(material.title, material.content, material.examName, material.subject)
                  } else if (material.link && material.link !== '#') {
                    window.open(material.link, '_blank')
                  } else {
                    // Generate PDF from description if no content
                    downloadPDF(material.title, material.description, material.examName, material.subject)
                  }
                }}
              >
                <Download size={16} />
                Download PDF
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredMaterials.length === 0 && (
        <div className="empty-state">
          <p>No preparation materials found. Add your first material to get started!</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingMaterial(null)
        }}
        title={editingMaterial ? 'Edit Material' : 'Add New Material'}
      >
        <form onSubmit={handleSubmit} className="material-form">
          <div className="form-group">
            <label>Exam *</label>
            <select name="examId" required defaultValue={editingMaterial?.examId || ''}>
              <option value="">Select exam</option>
              {exams.map(exam => (
                <option key={exam.id} value={exam.id}>
                  {exam.name}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Material Title *</label>
            <input
              type="text"
              name="title"
              required
              defaultValue={editingMaterial?.title || ''}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Type *</label>
              <select name="type" required defaultValue={editingMaterial?.type || ''}>
                <option value="">Select type</option>
                <option value="PDF">PDF</option>
                <option value="Video">Video</option>
                <option value="Document">Document</option>
                <option value="Notes">Notes</option>
              </select>
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input
                type="text"
                name="subject"
                required
                defaultValue={editingMaterial?.subject || ''}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              rows="3"
              required
              defaultValue={editingMaterial?.description || ''}
            />
          </div>
          <div className="form-group">
            <label>Content (for PDF download) *</label>
            <textarea
              name="content"
              rows="10"
              required
              defaultValue={editingMaterial?.content || editingMaterial?.description || ''}
              placeholder="Enter the full content that will be included in the PDF download..."
            />
          </div>
          <div className="form-group">
            <label>Link/URL (Optional)</label>
            <input
              type="url"
              name="link"
              defaultValue={editingMaterial?.link || ''}
              placeholder="https://example.com/material.pdf (optional)"
            />
          </div>
          <div className="form-group">
            <label>Date Added</label>
            <input
              type="date"
              name="dateAdded"
              defaultValue={editingMaterial?.dateAdded || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingMaterial ? 'Update' : 'Add'} Material
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default PreparationMaterials

