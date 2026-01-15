import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { Plus, Edit, Trash2, Search, Clock, BookOpen, TrendingUp } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Modal from '../components/Modal'
import TestTaking from '../components/TestTaking'
import TestResults from '../components/TestResults'
import { requireAuth, isAdmin } from '../utils/auth'
import './MockTests.css'

const MockTests = () => {
  const navigate = useNavigate()
  const { mockTests, exams, addMockTest, updateMockTest, deleteMockTest, generateSampleQuestions } = useData()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingTest, setEditingTest] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTest, setActiveTest] = useState(null)
  const [testResults, setTestResults] = useState(null)
  const [testQuestions, setTestQuestions] = useState(null)
  const [isAdminUser, setIsAdminUser] = useState(false)

  useEffect(() => {
    if (!requireAuth(navigate)) {
      return
    }
    setIsAdminUser(isAdmin())
  }, [navigate])

  const handleAdd = () => {
    setEditingTest(null)
    setIsModalOpen(true)
  }

  const handleEdit = (test) => {
    setEditingTest(test)
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this mock test?')) {
      deleteMockTest(id)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const examId = formData.get('examId')
    const examSelect = e.target.elements.examId
    const selectedExamName = examSelect.options[examSelect.selectedIndex]?.text || ''
    const exam = exams.find(e => e.id === examId)
    const testData = {
      examId,
      // Use exam name from exams list if found, otherwise fall back to the selected option text
      examName: exam?.name || selectedExamName || '',
      title: formData.get('title'),
      duration: parseInt(formData.get('duration')),
      totalQuestions: parseInt(formData.get('totalQuestions')),
      subject: formData.get('subject'),
      difficulty: formData.get('difficulty'),
      dateCreated: formData.get('dateCreated') || new Date().toISOString().split('T')[0]
    }

    if (editingTest) {
      updateMockTest(editingTest.id, testData)
    } else {
      addMockTest(testData)
    }
    setIsModalOpen(false)
    setEditingTest(null)
  }

  const handleStartTest = (test) => {
    // Generate questions for the test using examId and totalQuestions
    // Use examId to get the correct question pool for the exam
    const questions = generateSampleQuestions(test.examId, test.totalQuestions || 10)
    
    // Validate that questions were generated
    if (!questions || questions.length === 0) {
      alert('Error: No questions could be generated for this test. Please contact support.')
      console.error('Failed to generate questions for test:', test)
      return
    }
    
    setTestQuestions(questions)
    setActiveTest(test)
    setTestResults(null)
  }

  const handleTestComplete = (results) => {
    setTestResults(results)
    setActiveTest(null)
    setTestQuestions(null)
  }

  const handleExitTest = () => {
    if (window.confirm('Are you sure you want to exit? Your progress will be lost.')) {
      setActiveTest(null)
      setTestQuestions(null)
      setTestResults(null)
    }
  }

  const handleBackToTests = () => {
    setTestResults(null)
    setActiveTest(null)
    setTestQuestions(null)
  }

  const filteredTests = mockTests.filter(test =>
    test.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.examName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Show test taking interface
  if (activeTest && testQuestions) {
    return (
      <TestTaking
        test={activeTest}
        questions={testQuestions}
        onComplete={handleTestComplete}
        onExit={handleExitTest}
      />
    )
  }

  // Show test results
  if (testResults) {
    return (
      <TestResults
        results={testResults}
        onBack={handleBackToTests}
        onReview={handleBackToTests}
      />
    )
  }

  // Show mock tests list
  return (
    <div className="mock-tests-page">
      <div className="page-header">
        <h1>Mock Tests</h1>
        {isAdminUser && (
          <Button onClick={handleAdd}>
            <Plus size={20} />
            Add Mock Test
          </Button>
        )}
      </div>

      <div className="filters">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search mock tests..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="tests-grid">
        {filteredTests.map(test => (
          <Card key={test.id} className="test-card">
            <div className="test-header">
              <h3>{test.title}</h3>
              <span className={`difficulty-badge ${test.difficulty.toLowerCase()}`}>
                {test.difficulty}
              </span>
            </div>
            <div className="test-exam">
              <BookOpen size={16} />
              <span>{test.examName}</span>
            </div>
            <div className="test-details">
              <div className="detail-item">
                <Clock size={16} />
                <span>{test.duration} minutes</span>
              </div>
              <div className="detail-item">
                <TrendingUp size={16} />
                <span>{test.totalQuestions} questions</span>
              </div>
            </div>
            <div className="test-info">
              <div className="info-item">
                <strong>Subject:</strong> {test.subject}
              </div>
              <div className="info-item">
                <strong>Created:</strong> {test.dateCreated}
              </div>
            </div>
            <div className="test-actions">
              <Button variant="primary" onClick={() => handleStartTest(test)}>
                Start Test
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredTests.length === 0 && (
        <div className="empty-state">
          <p>No mock tests found. Add your first mock test to get started!</p>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingTest(null)
        }}
        title={editingTest ? 'Edit Mock Test' : 'Add New Mock Test'}
      >
        <form onSubmit={handleSubmit} className="test-form">
          <div className="form-group">
            <label>Exam *</label>
            <select name="examId" required defaultValue={editingTest?.examId || ''}>
              <option value="">Select exam</option>
              {exams.map(exam => (
                <option key={exam.id} value={exam.id}>
                  {exam.name}
                </option>
              ))}
              {/* Additional mock-test-only exams */}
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
            <input
              type="text"
              name="title"
              required
              defaultValue={editingTest?.title || ''}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Duration (minutes) *</label>
              <input
                type="number"
                name="duration"
                required
                min="1"
                defaultValue={editingTest?.duration || ''}
              />
            </div>
            <div className="form-group">
              <label>Total Questions *</label>
              <input
                type="number"
                name="totalQuestions"
                required
                min="1"
                defaultValue={editingTest?.totalQuestions || ''}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Subject *</label>
            <input
              type="text"
              name="subject"
              required
              defaultValue={editingTest?.subject || ''}
            />
          </div>
          <div className="form-group">
            <label>Difficulty *</label>
            <select name="difficulty" required defaultValue={editingTest?.difficulty || ''}>
              <option value="">Select difficulty</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div className="form-group">
            <label>Date Created</label>
            <input
              type="date"
              name="dateCreated"
              defaultValue={editingTest?.dateCreated || new Date().toISOString().split('T')[0]}
            />
          </div>
          <div className="form-actions">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">
              {editingTest ? 'Update' : 'Add'} Mock Test
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default MockTests

