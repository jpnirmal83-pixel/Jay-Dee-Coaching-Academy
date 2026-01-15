import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Shield, Users, BarChart3, FileText, Building2, Calendar, TrendingUp, LogOut, Download, Edit, Trash2, Search, BookOpen, Newspaper, Plus, RotateCcw } from 'lucide-react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { useData } from '../context/DataContext'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import './Admin.css'

const Admin = () => {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminData, setAdminData] = useState({
    username: '',
    password: ''
  })
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalExams: 0,
    totalMaterials: 0,
    totalCenters: 0
  })
  const [dateFilter, setDateFilter] = useState('all') // all, daily, weekly, monthly
  const [users, setUsers] = useState([])
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('exams') // exams, centers, tests, materials, affairs
  const [editingItem, setEditingItem] = useState(null)
  const [editModalType, setEditModalType] = useState(null) // 'exam', 'center', 'test', 'material', 'affair'

  const {
    exams, coachingCenters, mockTests, preparationMaterials, currentAffairs,
    addExam, updateExam, deleteExam,
    addCoachingCenter, updateCoachingCenter, deleteCoachingCenter,
    addMockTest, updateMockTest, deleteMockTest,
    updatePreparationMaterial, deletePreparationMaterial,
    updateCurrentAffair, deleteCurrentAffair
  } = useData()

  useEffect(() => {
    // Check if admin is already logged in
    const adminSession = localStorage.getItem('adminSession')
    if (adminSession === 'true') {
      setIsAuthenticated(true)
      loadStats()
    }
  }, [])

  useEffect(() => {
    if (isAuthenticated) {
      loadStats()
      loadUsers()
    }
  }, [isAuthenticated])

  const loadUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/users')
      if (response.ok) {
        const usersData = await response.json()
        setUsers(usersData)
      } else {
        console.error('Failed to fetch users')
        // Fallback to local storage if API fails, or show empty
        // const usersData = JSON.parse(localStorage.getItem('users') || '[]')
        // setUsers(usersData)
      }
    } catch (error) {
      console.error('Error loading users:', error)
    }
  }

  const loadStats = () => {
    // const users = JSON.parse(localStorage.getItem('users') || '[]') // Removed
    const exams = JSON.parse(localStorage.getItem('exams') || '[]')
    const materials = JSON.parse(localStorage.getItem('preparationMaterials') || '[]')
    const centers = JSON.parse(localStorage.getItem('coachingCenters') || '[]')

    setStats(prev => ({
      ...prev,
      // totalUsers: users.length, // Updated via useEffect on users dependency
      totalExams: exams.length,
      totalMaterials: materials.length,
      totalCenters: centers.length
    }))
  }

  // Update stats when users list changes
  useEffect(() => {
    setStats(prev => ({
      ...prev,
      totalUsers: users.length
    }))
  }, [users])

  const handleLogin = (e) => {
    e.preventDefault()

    // Simple admin authentication (in production, use proper authentication)
    if (adminData.username === 'jpnirmal8304@gmail.com' && adminData.password === 'Jpnirmal@$1234') {
      localStorage.setItem('adminSession', 'true')
      setIsAuthenticated(true)
    } else {
      alert('Invalid admin credentials. Please check your username and password.')
    }
  }

  const handleReset = (e) => {
    e.preventDefault()
    setAdminData({
      username: '',
      password: ''
    })
  }

  const handleLogout = () => {
    localStorage.removeItem('adminSession')
    setIsAuthenticated(false)
    setAdminData({ username: '', password: '' })
  }

  // Filter users by date range
  const getFilteredUsers = () => {
    // const users = JSON.parse(localStorage.getItem('users') || '[]') // Use state instead
    const now = new Date()
    let startDate = new Date()

    switch (dateFilter) {
      case 'daily':
        startDate.setHours(0, 0, 0, 0)
        break
      case 'weekly':
        startDate.setDate(now.getDate() - 7)
        startDate.setHours(0, 0, 0, 0)
        break
      case 'monthly':
        startDate.setMonth(now.getMonth() - 1)
        startDate.setHours(0, 0, 0, 0)
        break
      default:
        return users
    }

    return users.filter(user => {
      if (!user.registeredAt) return false
      const registeredDate = new Date(user.registeredAt)
      if (isNaN(registeredDate.getTime())) return false // Invalid date

      // Compare only the date part or ensuring it's after start date
      return registeredDate >= startDate
    })
  }

  // Export to Excel
  const exportToExcel = () => {
    const filteredUsers = getFilteredUsers()

    if (filteredUsers.length === 0) {
      alert('No users found for the selected date range.')
      return
    }

    // Prepare data for Excel
    const formatDOB = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      // Check if valid date
      if (isNaN(date.getTime())) return dateString
      // Return YYYY-MM-DD
      return date.toISOString().split('T')[0]
    }

    const formatRegisteredAt = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return dateString
      // Format to local date time string
      return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      })
    }

    const excelData = filteredUsers.map(user => ({
      'User ID': user.id,
      'Full Name': user.fullName || '',
      'Father Name': user.fatherName || '',
      'Mother Name': user.motherName || '',
      'Email': user.email || '',
      'Phone Number': user.phone || '',
      'Alternate Mobile': user.alternateMobile || '',
      'Date of Birth': formatDOB(user.dateOfBirth),
      'Exam of Interest': user.examInterest || '',
      'Registered At': formatRegisteredAt(user.registeredAt)
    }))

    // Create workbook and worksheet
    const ws = XLSX.utils.json_to_sheet(excelData)
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Users')

    // Generate filename with date range
    const dateStr = new Date().toISOString().split('T')[0]
    const filename = `users_${dateFilter}_${dateStr}.xlsx`

    // Save file
    XLSX.writeFile(wb, filename)
    alert(`Excel file downloaded successfully! (${filteredUsers.length} users)`)
  }

  // Export to PDF
  const exportToPDF = () => {
    const filteredUsers = getFilteredUsers()

    if (filteredUsers.length === 0) {
      alert('No users found for the selected date range.')
      return
    }

    const doc = new jsPDF()

    // Add title
    doc.setFontSize(18)
    doc.text('User Registration Report', 14, 15)

    // Add date range info
    doc.setFontSize(10)
    const dateRangeText = `Date Range: ${dateFilter.charAt(0).toUpperCase() + dateFilter.slice(1)}`
    doc.text(dateRangeText, 14, 22)
    doc.text(`Total Users: ${filteredUsers.length}`, 14, 27)
    doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 32)

    // Helper functions for date formatting
    const formatDOB = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return dateString
      return date.toISOString().split('T')[0]
    }

    const formatRegisteredAt = (dateString) => {
      if (!dateString) return ''
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return dateString
      // Format to local date time string in simpler format for PDF
      return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      })
    }

    // Prepare table data
    const tableData = filteredUsers.map(user => [
      user.id || '',
      user.fullName || '',
      user.fatherName || '',
      user.motherName || '',
      user.email || '',
      user.phone || '',
      user.alternateMobile || '',
      formatDOB(user.dateOfBirth),
      user.examInterest || '',
      formatRegisteredAt(user.registeredAt)
    ])

    // Add table
    autoTable(doc, {
      startY: 38,
      head: [['User ID', 'Full Name', 'Father Name', 'Mother Name', 'Email', 'Phone', 'Alt Mobile', 'DOB', 'Exam Interest', 'Registered At']],
      body: tableData,
      styles: { fontSize: 7 },
      headStyles: { fillColor: [99, 102, 241] },
      margin: { top: 38 }
    })

    // Generate filename
    const dateStr = new Date().toISOString().split('T')[0]
    const filename = `users_${dateFilter}_${dateStr}.pdf`

    // Save file
    doc.save(filename)
    alert(`PDF file downloaded successfully! (${filteredUsers.length} users)`)
  }

  // Handle edit user
  const handleEditUser = (user) => {
    setEditingUser(user)
    setIsEditModalOpen(true)
  }

  // Handle delete user
  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      const updatedUsers = users.filter(user => user.id !== userId)
      localStorage.setItem('users', JSON.stringify(updatedUsers))
      setUsers(updatedUsers)
      loadStats()
      alert('User deleted successfully!')
    }
  }

  // Handle update user
  const handleUpdateUser = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)

    const updatedUser = {
      ...editingUser,
      fullName: formData.get('fullName'),
      fatherName: formData.get('fatherName'),
      motherName: formData.get('motherName'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      alternateMobile: formData.get('alternateMobile'),
      dateOfBirth: formData.get('dateOfBirth'),
      examInterest: formData.get('examInterest')
    }

    const updatedUsers = users.map(user =>
      user.id === editingUser.id ? updatedUser : user
    )

    localStorage.setItem('users', JSON.stringify(updatedUsers))
    setUsers(updatedUsers)
    setIsEditModalOpen(false)
    setEditingUser(null)
    alert('User updated successfully!')
  }

  // Handle content item updates (both add and edit)
  const handleContentUpdate = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const isAdding = !editingItem

    if (editModalType === 'exam') {
      const examData = {
        name: formData.get('name'),
        type: formData.get('type'),
        description: formData.get('description'),
        eligibility: formData.get('eligibility'),
        examDate: formData.get('examDate'),
        applicationDeadline: formData.get('applicationDeadline')
      }
      if (isAdding) {
        addExam(examData)
        alert('Exam added successfully!')
      } else {
        updateExam(editingItem.id, examData)
        alert('Exam updated successfully!')
      }
    } else if (editModalType === 'center') {
      const centerData = {
        name: formData.get('name'),
        location: formData.get('location'),
        contact: formData.get('contact'),
        email: formData.get('email'),
        courses: formData.get('courses').split(',').map(c => c.trim()).filter(c => c),
        rating: parseFloat(formData.get('rating')) || 0
      }
      if (isAdding) {
        addCoachingCenter(centerData)
        alert('Coaching center added successfully!')
      } else {
        updateCoachingCenter(editingItem.id, centerData)
        alert('Coaching center updated successfully!')
      }
    } else if (editModalType === 'test') {
      const examId = formData.get('examId')
      const examSelect = e.target.elements.examId
      const selectedExamName = examSelect.options[examSelect.selectedIndex]?.text || ''
      const testData = {
        examId,
        examName: exams.find(e => e.id === examId)?.name || selectedExamName || '',
        title: formData.get('title'),
        duration: parseInt(formData.get('duration')),
        totalQuestions: parseInt(formData.get('totalQuestions')),
        subject: formData.get('subject'),
        difficulty: formData.get('difficulty'),
        dateCreated: formData.get('dateCreated') || new Date().toISOString().split('T')[0]
      }
      if (isAdding) {
        addMockTest(testData)
        alert('Mock test added successfully!')
      } else {
        updateMockTest(editingItem.id, testData)
        alert('Mock test updated successfully!')
      }
    } else if (editModalType === 'material') {
      const materialData = {
        title: formData.get('title'),
        examName: formData.get('examName'),
        subject: formData.get('subject'),
        type: formData.get('type'),
        description: formData.get('description'),
        content: formData.get('content'),
        link: formData.get('link'),
        dateAdded: formData.get('dateAdded')
      }
      updatePreparationMaterial(editingItem.id, materialData)
      alert('Material updated successfully!')
    } else if (editModalType === 'affair') {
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
      updateCurrentAffair(editingItem.id, affairData)
      alert('Current affair updated successfully!')
    }

    setEditingItem(null)
    setEditModalType(null)
    loadStats()
  }

  // Filter users by search term
  const filteredUsers = users.filter(user =>
    user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.phone?.includes(searchTerm) ||
    user.id?.toUpperCase().includes(searchTerm.toUpperCase())
  )

  if (!isAuthenticated) {
    return (
      <div className="admin-page">
        <div className="admin-login-container">
          <Card className="admin-login-card">
            <div className="admin-login-header">
              <Shield size={48} className="admin-icon" />
              <h1>Admin Login</h1>
              <p>Access the admin dashboard</p>
            </div>

            <form onSubmit={handleLogin} className="admin-login-form">
              <div className="form-group">
                <label>Username *</label>
                <input
                  type="text"
                  value={adminData.username}
                  onChange={(e) => setAdminData(prev => ({ ...prev, username: e.target.value }))}
                  placeholder="Enter admin username"
                  required
                />
              </div>

              <div className="form-group">
                <label>Password *</label>
                <input
                  type="password"
                  value={adminData.password}
                  onChange={(e) => setAdminData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter admin password"
                  required
                />
              </div>

              <div className="admin-form-actions">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  className="admin-reset-button"
                >
                  <RotateCcw size={18} />
                  Reset
                </Button>
                <Button type="submit" variant="primary" className="admin-login-button">
                  <Shield size={20} />
                  Login as Admin
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="admin-header-content">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage your coaching centre platform</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut size={18} />
            Logout
          </Button>
        </div>
      </div>

      <div className="admin-stats">
        <Card className="stat-card">
          <div className="stat-icon users">
            <Users size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon exams">
            <FileText size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalExams}</div>
            <div className="stat-label">Total Exams</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon materials">
            <FileText size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalMaterials}</div>
            <div className="stat-label">Study Materials</div>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon centers">
            <Building2 size={32} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalCenters}</div>
            <div className="stat-label">Coaching Centers</div>
          </div>
        </Card>
      </div>

      <div className="admin-sections">
        <Card className="admin-section-card">
          <h2>
            <BarChart3 size={24} />
            Platform Overview
          </h2>
          <div className="admin-info">
            <div className="info-item">
              <strong>Platform Status:</strong> Active
            </div>
            <div className="info-item">
              <strong>Last Updated:</strong> {new Date().toLocaleDateString()}
            </div>
            <div className="info-item">
              <strong>Total Content:</strong> {stats.totalExams + stats.totalMaterials} items
            </div>
          </div>
        </Card>

        <Card className="admin-section-card">
          <h2>
            <TrendingUp size={24} />
            Quick Actions
          </h2>
          <div className="admin-actions">
            <Button variant="primary" onClick={() => navigate('/exams')}>
              Manage Exams
            </Button>
            <Button variant="primary" onClick={() => navigate('/coaching-centers')}>
              Manage Centers
            </Button>
            <Button variant="primary" onClick={() => navigate('/preparation-materials')}>
              Manage Materials
            </Button>
            <Button variant="primary" onClick={() => navigate('/current-affairs')}>
              Manage Current Affairs
            </Button>
          </div>
        </Card>

        <Card className="admin-section-card">
          <h2>
            <Users size={24} />
            User Management
          </h2>
          <div className="admin-info">
            <p>View and manage registered users from the platform.</p>
            <div className="user-export-section">
              <div className="date-filter-group">
                <label>Select Date Range:</label>
                <select
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="date-filter-select"
                >
                  <option value="all">All Time</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>
              <div className="export-buttons">
                <Button variant="primary" onClick={exportToExcel}>
                  <Download size={18} />
                  Download Excel
                </Button>
                <Button variant="primary" onClick={exportToPDF}>
                  <Download size={18} />
                  Download PDF
                </Button>
              </div>
              <div className="user-count-info">
                <p>Users in selected range: <strong>{getFilteredUsers().length}</strong></p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="admin-section-card user-list-card">
          <h2>
            <Users size={24} />
            All Users ({users.length})
          </h2>
          <div className="user-search-section">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search users by name, email, phone, or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="users-table-container">
            {filteredUsers.length === 0 ? (
              <div className="empty-state">
                <p>No users found.</p>
              </div>
            ) : (
              <table className="users-table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Exam Interest</th>
                    <th>Registered At</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.id}</td>
                      <td>{user.fullName || '-'}</td>
                      <td>{user.email || '-'}</td>
                      <td>{user.phone || '-'}</td>
                      <td>{user.examInterest || '-'}</td>
                      <td>{user.registeredAt ? new Date(user.registeredAt).toLocaleDateString() : '-'}</td>
                      <td>
                        <div className="action-buttons">
                          <Button
                            variant="outline"
                            onClick={() => handleEditUser(user)}
                          >
                            <Edit size={16} />
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            <Trash2 size={16} />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </Card>

        <Card className="admin-section-card content-management-card">
          <h2>
            <BarChart3 size={24} />
            Content Management
          </h2>
          <div className="content-tabs">
            <button
              className={`content-tab ${activeTab === 'exams' ? 'active' : ''}`}
              onClick={() => setActiveTab('exams')}
            >
              <FileText size={18} />
              Exams ({exams.length})
            </button>
            <button
              className={`content-tab ${activeTab === 'centers' ? 'active' : ''}`}
              onClick={() => setActiveTab('centers')}
            >
              <Building2 size={18} />
              Centers ({coachingCenters.length})
            </button>
            <button
              className={`content-tab ${activeTab === 'tests' ? 'active' : ''}`}
              onClick={() => setActiveTab('tests')}
            >
              <BookOpen size={18} />
              Mock Tests ({mockTests.length})
            </button>
            <button
              className={`content-tab ${activeTab === 'materials' ? 'active' : ''}`}
              onClick={() => setActiveTab('materials')}
            >
              <FileText size={18} />
              Materials ({preparationMaterials.length})
            </button>
            <button
              className={`content-tab ${activeTab === 'affairs' ? 'active' : ''}`}
              onClick={() => setActiveTab('affairs')}
            >
              <Newspaper size={18} />
              Current Affairs ({currentAffairs.length})
            </button>
          </div>

          <div className="content-list-container">
            {activeTab === 'exams' && (
              <div className="content-list">
                <div className="content-list-header">
                  <Button variant="primary" onClick={() => {
                    setEditingItem(null)
                    setEditModalType('exam')
                  }}>
                    <Plus size={18} />
                    Add New Exam
                  </Button>
                </div>
                {exams.length === 0 ? (
                  <div className="empty-state">
                    <p>No exams found.</p>
                  </div>
                ) : (
                  <table className="content-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Type</th>
                        <th>Eligibility</th>
                        <th>Exam Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {exams.map(exam => (
                        <tr key={exam.id}>
                          <td>{exam.name}</td>
                          <td><span className="type-badge">{exam.type}</span></td>
                          <td>{exam.eligibility}</td>
                          <td>{exam.examDate || 'TBA'}</td>
                          <td>
                            <div className="action-buttons">
                              <Button variant="outline" onClick={() => {
                                setEditingItem(exam)
                                setEditModalType('exam')
                              }}>
                                <Edit size={14} />
                                Edit
                              </Button>
                              <Button variant="danger" onClick={() => {
                                if (window.confirm('Are you sure you want to delete this exam?')) {
                                  deleteExam(exam.id)
                                  loadStats()
                                  alert('Exam deleted successfully!')
                                }
                              }}>
                                <Trash2 size={14} />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === 'centers' && (
              <div className="content-list">
                <div className="content-list-header">
                  <Button variant="primary" onClick={() => {
                    setEditingItem(null)
                    setEditModalType('center')
                  }}>
                    <Plus size={18} />
                    Add New Center
                  </Button>
                </div>
                {coachingCenters.length === 0 ? (
                  <div className="empty-state">
                    <p>No coaching centers found.</p>
                  </div>
                ) : (
                  <table className="content-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Location</th>
                        <th>Contact</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coachingCenters.map(center => (
                        <tr key={center.id}>
                          <td>{center.name}</td>
                          <td>{center.location}</td>
                          <td>{center.contact}</td>
                          <td>{center.rating}</td>
                          <td>
                            <div className="action-buttons">
                              <Button variant="outline" size="small" onClick={() => {
                                setEditingItem(center)
                                setEditModalType('center')
                              }}>
                                <Edit size={14} />
                                Edit
                              </Button>
                              <Button variant="danger" size="small" onClick={() => {
                                if (window.confirm('Are you sure you want to delete this coaching center?')) {
                                  deleteCoachingCenter(center.id)
                                  loadStats()
                                  alert('Coaching center deleted successfully!')
                                }
                              }}>
                                <Trash2 size={14} />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === 'tests' && (
              <div className="content-list">
                <div className="content-list-header">
                  <Button variant="primary" onClick={() => {
                    setEditingItem(null)
                    setEditModalType('test')
                  }}>
                    <Plus size={18} />
                    Add New Mock Test
                  </Button>
                </div>
                {mockTests.length === 0 ? (
                  <div className="empty-state">
                    <p>No mock tests found.</p>
                  </div>
                ) : (
                  <table className="content-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Exam</th>
                        <th>Duration</th>
                        <th>Questions</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {mockTests.map(test => (
                        <tr key={test.id}>
                          <td>{test.title}</td>
                          <td>{test.examName}</td>
                          <td>{test.duration} min</td>
                          <td>{test.totalQuestions}</td>
                          <td>
                            <div className="action-buttons">
                              <Button variant="outline" size="small" onClick={() => {
                                setEditingItem(test)
                                setEditModalType('test')
                              }}>
                                <Edit size={14} />
                                Edit
                              </Button>
                              <Button variant="danger" size="small" onClick={() => {
                                if (window.confirm('Are you sure you want to delete this mock test?')) {
                                  deleteMockTest(test.id)
                                  loadStats()
                                  alert('Mock test deleted successfully!')
                                }
                              }}>
                                <Trash2 size={14} />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="content-list">
                {preparationMaterials.length === 0 ? (
                  <div className="empty-state">
                    <p>No materials found.</p>
                  </div>
                ) : (
                  <table className="content-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Exam</th>
                        <th>Subject</th>
                        <th>Type</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {preparationMaterials.map(material => (
                        <tr key={material.id}>
                          <td>{material.title}</td>
                          <td>{material.examName}</td>
                          <td>{material.subject}</td>
                          <td>{material.type}</td>
                          <td>
                            <div className="action-buttons">
                              <Button variant="outline" size="small" onClick={() => {
                                setEditingItem(material)
                                setEditModalType('material')
                              }}>
                                <Edit size={14} />
                                Edit
                              </Button>
                              <Button variant="danger" size="small" onClick={() => {
                                if (window.confirm('Are you sure you want to delete this material?')) {
                                  deletePreparationMaterial(material.id)
                                  loadStats()
                                  alert('Material deleted successfully!')
                                }
                              }}>
                                <Trash2 size={14} />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {activeTab === 'affairs' && (
              <div className="content-list">
                {currentAffairs.length === 0 ? (
                  <div className="empty-state">
                    <p>No current affairs found.</p>
                  </div>
                ) : (
                  <table className="content-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Source</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentAffairs.map(affair => (
                        <tr key={affair.id}>
                          <td>{affair.title}</td>
                          <td>{affair.category}</td>
                          <td>{affair.date}</td>
                          <td>{affair.source}</td>
                          <td>
                            <div className="action-buttons">
                              <Button variant="outline" size="small" onClick={() => {
                                setEditingItem(affair)
                                setEditModalType('affair')
                              }}>
                                <Edit size={14} />
                                Edit
                              </Button>
                              <Button variant="danger" size="small" onClick={() => {
                                if (window.confirm('Are you sure you want to delete this current affair?')) {
                                  deleteCurrentAffair(affair.id)
                                  loadStats()
                                  alert('Current affair deleted successfully!')
                                }
                              }}>
                                <Trash2 size={14} />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false)
          setEditingUser(null)
        }}
        title="Edit User"
      >
        {editingUser && (
          <form onSubmit={handleUpdateUser} className="user-edit-form">
            <div className="form-group">
              <label>User ID</label>
              <input
                type="text"
                value={editingUser.id}
                disabled
                className="disabled-input"
              />
            </div>
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                required
                defaultValue={editingUser.fullName || ''}
              />
            </div>
            <div className="form-group">
              <label>Father Name</label>
              <input
                type="text"
                name="fatherName"
                defaultValue={editingUser.fatherName || ''}
              />
            </div>
            <div className="form-group">
              <label>Mother Name</label>
              <input
                type="text"
                name="motherName"
                defaultValue={editingUser.motherName || ''}
              />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                required
                defaultValue={editingUser.email || ''}
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                required
                maxLength="10"
                defaultValue={editingUser.phone || ''}
              />
            </div>
            <div className="form-group">
              <label>Alternate Mobile No</label>
              <input
                type="tel"
                name="alternateMobile"
                maxLength="10"
                defaultValue={editingUser.alternateMobile || ''}
              />
            </div>
            <div className="form-group">
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                required
                defaultValue={editingUser.dateOfBirth || ''}
              />
            </div>
            <div className="form-group">
              <label>Exam of Interest *</label>
              <select
                name="examInterest"
                required
                defaultValue={editingUser.examInterest || ''}
              >
                <option value="">Select an exam</option>
                <option value="UPSC Civil Services">UPSC Civil Services</option>
                <option value="SSC CGL">SSC CGL</option>
                <option value="CAT">CAT</option>
                <option value="TNPSC">TNPSC</option>
                <option value="IBPS PO">IBPS PO</option>
                <option value="IBPS Clerk">IBPS Clerk</option>
                <option value="RBI Grade A">RBI Grade A</option>
                <option value="RRB Assistant">RRB Assistant</option>
                <option value="NTPC">NTPC</option>
                <option value="IIT">IIT</option>
                <option value="JEE">JEE</option>
                <option value="NEET">NEET</option>
                <option value="Defense NDA">Defense NDA</option>
                <option value="TRB PG Assistant">TRB PG Assistant</option>
                <option value="TNUSRB SI/PC">TNUSRB SI/PC</option>
                <option value="Python">Python</option>
                <option value="SQL">SQL</option>
                <option value="AI and ML">AI and ML</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="Data Engineer">Data Engineer</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="Cloud">Cloud</option>
                <option value="Cyber Security">Cyber Security</option>
                <option value="Deep Learning">Deep Learning</option>
                <option value="10th CBSE">10th CBSE</option>
                <option value="11th CBSE">11th CBSE</option>
                <option value="12th CBSE">12th CBSE</option>
                <option value="SBI MMGS 2">SBI MMGS 2</option>
                <option value="SBI MMGS II">SBI MMGS II</option>
                <option value="SBI MMGS two">SBI MMGS two</option>
              </select>
            </div>
            <div className="form-actions">
              <Button type="button" variant="outline" onClick={() => {
                setIsEditModalOpen(false)
                setEditingUser(null)
              }}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Update User
              </Button>
            </div>
          </form>
        )}
      </Modal>

      {/* Content Add/Edit Modals */}
      <Modal
        isOpen={editModalType === 'exam'}
        onClose={() => {
          setEditingItem(null)
          setEditModalType(null)
        }}
        title={editingItem ? "Edit Exam" : "Add New Exam"}
      >
        <form onSubmit={handleContentUpdate} className="user-edit-form">
          <div className="form-group">
            <label>Exam Name *</label>
            <input type="text" name="name" required defaultValue={editingItem?.name || ''} />
          </div>
          <div className="form-group">
            <label>Exam Type *</label>
            <select name="type" required defaultValue={editingItem?.type || ''}>
              <option value="">Select type</option>
              <option value="government">Government</option>
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description *</label>
            <textarea name="description" rows="3" required defaultValue={editingItem?.description || ''} />
          </div>
          <div className="form-group">
            <label>Eligibility *</label>
            <input type="text" name="eligibility" required defaultValue={editingItem?.eligibility || ''} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Exam Date</label>
              <input type="date" name="examDate" defaultValue={editingItem?.examDate || ''} />
            </div>
            <div className="form-group">
              <label>Application Deadline</label>
              <input type="date" name="applicationDeadline" defaultValue={editingItem?.applicationDeadline || ''} />
            </div>
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => {
              setEditingItem(null)
              setEditModalType(null)
            }}>Cancel</Button>
            <Button type="submit" variant="primary">{editingItem ? 'Update Exam' : 'Add Exam'}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={editModalType === 'center'}
        onClose={() => {
          setEditingItem(null)
          setEditModalType(null)
        }}
        title={editingItem ? "Edit Coaching Center" : "Add New Coaching Center"}
      >
        <form onSubmit={handleContentUpdate} className="user-edit-form">
          <div className="form-group">
            <label>Center Name *</label>
            <input type="text" name="name" required defaultValue={editingItem?.name || ''} />
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input type="text" name="location" required defaultValue={editingItem?.location || ''} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Contact *</label>
              <input type="tel" name="contact" required defaultValue={editingItem?.contact || ''} />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input type="email" name="email" required defaultValue={editingItem?.email || ''} />
            </div>
          </div>
          <div className="form-group">
            <label>Courses (comma-separated) *</label>
            <input type="text" name="courses" required defaultValue={editingItem?.courses?.join(', ') || ''} placeholder="UPSC, IAS, IPS" />
          </div>
          <div className="form-group">
            <label>Rating (0-5)</label>
            <input type="number" name="rating" min="0" max="5" step="0.1" defaultValue={editingItem?.rating || 0} />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => {
              setEditingItem(null)
              setEditModalType(null)
            }}>Cancel</Button>
            <Button type="submit" variant="primary">{editingItem ? 'Update Center' : 'Add Center'}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={editModalType === 'test'}
        onClose={() => {
          setEditingItem(null)
          setEditModalType(null)
        }}
        title={editingItem ? "Edit Mock Test" : "Add New Mock Test"}
      >
        <form onSubmit={handleContentUpdate} className="user-edit-form">
          <div className="form-group">
            <label>Exam *</label>
            <select name="examId" required defaultValue={editingItem?.examId || ''}>
              <option value="">Select exam</option>
              {exams.map(exam => (
                <option key={exam.id} value={exam.id}>{exam.name}</option>
              ))}
              <option value="python">Python</option>
              <option value="sql">SQL</option>
              <option value="ai-ml">AI and ML</option>
              <option value="data-analyst">Data Analyst</option>
              <option value="data-engineer">Data Engineer</option>
              <option value="data-scientist">Data Scientist</option>
              <option value="cloud">Cloud</option>
              <option value="cyber-security">Cyber Security</option>
              <option value="deep-learning">Deep Learning</option>
              <option value="10th-cbse">10th CBSE</option>
              <option value="11th-cbse">11th CBSE</option>
              <option value="12th-cbse">12th CBSE</option>
              <option value="sbi-mmgs-2">SBI MMGS 2</option>
              <option value="sbi-mmgs-ii">SBI MMGS II</option>
              <option value="sbi-mmgs-two">SBI MMGS two</option>
            </select>
          </div>
          <div className="form-group">
            <label>Test Title *</label>
            <input type="text" name="title" required defaultValue={editingItem?.title || ''} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Duration (minutes) *</label>
              <input type="number" name="duration" required min="1" defaultValue={editingItem?.duration || ''} />
            </div>
            <div className="form-group">
              <label>Total Questions *</label>
              <input type="number" name="totalQuestions" required min="1" defaultValue={editingItem?.totalQuestions || ''} />
            </div>
          </div>
          <div className="form-group">
            <label>Subject *</label>
            <input type="text" name="subject" required defaultValue={editingItem?.subject || ''} />
          </div>
          <div className="form-group">
            <label>Difficulty *</label>
            <select name="difficulty" required defaultValue={editingItem?.difficulty || ''}>
              <option value="">Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div className="form-group">
            <label>Date Created</label>
            <input type="date" name="dateCreated" defaultValue={editingItem?.dateCreated || ''} />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => {
              setEditingItem(null)
              setEditModalType(null)
            }}>Cancel</Button>
            <Button type="submit" variant="primary">{editingItem ? 'Update Test' : 'Add Test'}</Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={!!editingItem && editModalType === 'material'}
        onClose={() => {
          setEditingItem(null)
          setEditModalType(null)
        }}
        title="Edit Material"
      >
        {editingItem && (
          <form onSubmit={handleContentUpdate} className="user-edit-form">
            <div className="form-group">
              <label>Title *</label>
              <input type="text" name="title" required defaultValue={editingItem.title || ''} />
            </div>
            <div className="form-group">
              <label>Exam Name *</label>
              <input type="text" name="examName" required defaultValue={editingItem.examName || ''} />
            </div>
            <div className="form-group">
              <label>Subject *</label>
              <input type="text" name="subject" required defaultValue={editingItem.subject || ''} />
            </div>
            <div className="form-group">
              <label>Type *</label>
              <select name="type" required defaultValue={editingItem.type || ''}>
                <option value="">Select type</option>
                <option value="PDF">PDF</option>
                <option value="Link">Link</option>
              </select>
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea name="description" rows="3" required defaultValue={editingItem.description || ''} />
            </div>
            <div className="form-group">
              <label>Content</label>
              <textarea name="content" rows="5" defaultValue={editingItem.content || ''} />
            </div>
            <div className="form-group">
              <label>Link</label>
              <input type="url" name="link" defaultValue={editingItem.link || ''} />
            </div>
            <div className="form-group">
              <label>Date Added</label>
              <input type="date" name="dateAdded" defaultValue={editingItem.dateAdded || ''} />
            </div>
            <div className="form-actions">
              <Button type="button" variant="outline" onClick={() => {
                setEditingItem(null)
                setEditModalType(null)
              }}>Cancel</Button>
              <Button type="submit" variant="primary">Update Material</Button>
            </div>
          </form>
        )}
      </Modal>

      <Modal
        isOpen={!!editingItem && editModalType === 'affair'}
        onClose={() => {
          setEditingItem(null)
          setEditModalType(null)
        }}
        title="Edit Current Affair"
      >
        {editingItem && (
          <form onSubmit={handleContentUpdate} className="user-edit-form">
            <div className="form-group">
              <label>Title *</label>
              <input type="text" name="title" required defaultValue={editingItem.title || ''} />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <input type="text" name="category" required defaultValue={editingItem.category || ''} />
            </div>
            <div className="form-group">
              <label>Date *</label>
              <input type="date" name="date" required defaultValue={editingItem.date || ''} />
            </div>
            <div className="form-group">
              <label>Source *</label>
              <input type="text" name="source" required defaultValue={editingItem.source || ''} />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea name="description" rows="2" required defaultValue={editingItem.description || ''} />
            </div>
            <div className="form-group">
              <label>Content *</label>
              <textarea name="content" rows="5" required defaultValue={editingItem.content || ''} />
            </div>
            <div className="form-group">
              <label>Relevant Exams (comma-separated) *</label>
              <input type="text" name="relevance" required defaultValue={editingItem.relevance?.join(', ') || ''} placeholder="UPSC, SSC, Banking" />
            </div>
            <div className="form-actions">
              <Button type="button" variant="outline" onClick={() => {
                setEditingItem(null)
                setEditModalType(null)
              }}>Cancel</Button>
              <Button type="submit" variant="primary">Update Article</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}

export default Admin


