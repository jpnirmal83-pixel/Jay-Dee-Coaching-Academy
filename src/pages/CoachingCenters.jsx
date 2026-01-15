import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, MapPin, Phone, Mail, Star } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { requireAuth, isAdmin } from '../utils/auth'
import './CoachingCenters.css'

const CoachingCenters = () => {
  const navigate = useNavigate()
  const { coachingCenters, addCoachingCenter, updateCoachingCenter, deleteCoachingCenter } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCenter, setEditingCenter] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isAdminUser, setIsAdminUser] = useState(false)

  useEffect(() => {
    if (!requireAuth(navigate)) {
      return
    }
    setIsAdminUser(isAdmin())
  }, [navigate])

  const handleAdd = () => {
    setEditingCenter(null)
    setIsModalOpen(true)
  }

  const handleEdit = (center) => {
    setEditingCenter(center)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this coaching center?')) {
      deleteCoachingCenter(id)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const courses = formData.get('courses').split(',').map(c => c.trim()).filter(c => c)
    const centerData = {
      name: formData.get('name'),
      location: formData.get('location'),
      contact: formData.get('contact'),
      email: formData.get('email'),
      courses,
      rating: parseFloat(formData.get('rating')) || 0
    }

    if (editingCenter) {
      updateCoachingCenter(editingCenter.id, centerData)
    } else {
      addCoachingCenter(centerData)
    }
    setIsModalOpen(false)
    setEditingCenter(null)
  }

  const filteredCenters = coachingCenters.filter(center =>
    center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    center.location.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="coaching-centers-page">
      <div className="page-header">
        <h1>Coaching Centers</h1>
        {isAdminUser && (
          <Button onClick={handleAdd}>
            <Plus size={20} />
            Add Center
          </Button>
        )}
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search centers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="centers-grid">
        {filteredCenters.map(center => (
          <Card key={center.id} className="center-card">
            <div className="center-header">
              <h3>{center.name}</h3>
              <div className="rating">
                <Star size={18} fill="currentColor" />
                <span>{center.rating}</span>
              </div>
            </div>
            <div className="center-details">
              <div className="detail-item">
                <MapPin size={16} />
                <span>{center.location}</span>
              </div>
              <div className="detail-item">
                <Phone size={16} />
                <span>{center.contact}</span>
              </div>
              <div className="detail-item">
                <Mail size={16} />
                <span>{center.email}</span>
              </div>
            </div>
            <div className="courses">
              <strong>Courses:</strong>
              <div className="course-tags">
                {center.courses.map((course, idx) => (
                  <span key={idx} className="course-tag">{course}</span>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredCenters.length === 0 && (
        <div className="empty-state">
          <p>No coaching centers found. Add your first center to get started!</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingCenter(null)
        }}
        title={editingCenter ? 'Edit Coaching Center' : 'Add New Coaching Center'}
      >
        <form onSubmit={handleSubmit} className="center-form">
          <div className="form-group">
            <label>Center Name *</label>
            <input
              type="text"
              name="name"
              required
              defaultValue={editingCenter?.name || ''}
            />
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              required
              defaultValue={editingCenter?.location || ''}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Contact *</label>
              <input
                type="tel"
                name="contact"
                required
                defaultValue={editingCenter?.contact || ''}
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                required
                defaultValue={editingCenter?.email || ''}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Courses (comma-separated) *</label>
            <input
              type="text"
              name="courses"
              required
              defaultValue={editingCenter?.courses?.join(', ') || ''}
              placeholder="UPSC, IAS, IPS"
            />
          </div>
          <div className="form-group">
            <label>Rating (0-5)</label>
            <input
              type="number"
              name="rating"
              min="0"
              max="5"
              step="0.1"
              defaultValue={editingCenter?.rating || 0}
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingCenter ? 'Update' : 'Add'} Center
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default CoachingCenters






