import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Filter } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { requireAuth, isAdmin } from '../utils/auth'
import './Exams.css'

const Exams = () => {
  const navigate = useNavigate()
  const { exams, addExam, updateExam, deleteExam } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingExam, setEditingExam] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [isAdminUser, setIsAdminUser] = useState(false)

  useEffect(() => {
    if (!requireAuth(navigate)) {
      return
    }
    setIsAdminUser(isAdmin())
  }, [navigate])

  const handleAdd = () => {
    setEditingExam(null)
    setIsModalOpen(true)
  }

  const handleEdit = (exam) => {
    setEditingExam(exam)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this exam?')) {
      deleteExam(id)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const examData = {
      name: formData.get('name'),
      type: formData.get('type'),
      description: formData.get('description'),
      eligibility: formData.get('eligibility'),
      examDate: formData.get('examDate'),
      applicationDeadline: formData.get('applicationDeadline')
    }

    if (editingExam) {
      updateExam(editingExam.id, examData)
    } else {
      addExam(examData)
    }
    setIsModalOpen(false)
    setEditingExam(null)
  }

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterType === 'all' || exam.type === filterType
    return matchesSearch && matchesFilter
  })

  return (
    <div className="exams-page">
      <div className="page-header">
        <h1>Exams</h1>
        {isAdminUser && (
          <Button onClick={handleAdd}>
            <Plus size={20} />
            Add Exam
          </Button>
        )}
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search exams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-box">
          <Filter size={20} />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="all">All Types</option>
            <option value="government">Government</option>
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </div>
      </div>

      <div className="exams-grid">
        {filteredExams.map(exam => (
          <Card key={exam.id} className="exam-card">
            <div className="exam-header">
              <h3>{exam.name}</h3>
              <span className={`exam-type-badge ${exam.type}`}>
                {exam.type}
              </span>
            </div>
            <p className="exam-description">{exam.description}</p>
            <div className="exam-details">
              <div className="detail-item">
                <strong>Eligibility:</strong> {exam.eligibility}
              </div>
              <div className="detail-item">
                <strong>Exam Date:</strong> {exam.examDate || 'TBA'}
              </div>
              <div className="detail-item">
                <strong>Application Deadline:</strong> {exam.applicationDeadline || 'TBA'}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredExams.length === 0 && (
        <div className="empty-state">
          <p>No exams found. Add your first exam to get started!</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingExam(null)
        }}
        title={editingExam ? 'Edit Exam' : 'Add New Exam'}
      >
        <form onSubmit={handleSubmit} className="exam-form">
          <div className="form-group">
            <label>Exam Name *</label>
            <input
              type="text"
              name="name"
              required
              defaultValue={editingExam?.name || ''}
            />
          </div>
          <div className="form-group">
            <label>Exam Type *</label>
            <select name="type" required defaultValue={editingExam?.type || ''}>
              <option value="">Select type</option>
              <option value="government">Government</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              rows="3"
              required
              defaultValue={editingExam?.description || ''}
            />
          </div>
          <div className="form-group">
            <label>Eligibility *</label>
            <input
              type="text"
              name="eligibility"
              required
              defaultValue={editingExam?.eligibility || ''}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Exam Date</label>
              <input
                type="date"
                name="examDate"
                defaultValue={editingExam?.examDate || ''}
              />
            </div>
            <div className="form-group">
              <label>Application Deadline</label>
              <input
                type="date"
                name="applicationDeadline"
                defaultValue={editingExam?.applicationDeadline || ''}
              />
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingExam ? 'Update' : 'Add'} Exam
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Exams






