import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus, Mail, Phone, Lock, User, GraduationCap } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import './Register.css'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    fullName: '',
    fatherName: '',
    motherName: '',
    email: '',
    phone: '',
    alternateMobile: '',
    password: '',
    confirmPassword: '',
    examInterest: '',
    dateOfBirth: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number'
    }

    // Validate alternate mobile if provided (optional field)
    if (formData.alternateMobile.trim() && !/^[0-9]{10}$/.test(formData.alternateMobile)) {
      newErrors.alternateMobile = 'Please enter a valid 10-digit phone number'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.examInterest) {
      newErrors.examInterest = 'Please select an exam of interest'
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Generate unique 5-digit alphanumeric user ID
  const generateUniqueId = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    let newId
    let isUnique = false
    const maxAttempts = 1000 // Prevent infinite loop
    let attempts = 0

    // Characters for alphanumeric ID (0-9, A-Z)
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'

    while (!isUnique && attempts < maxAttempts) {
      // Generate 5-character alphanumeric ID
      newId = ''
      for (let i = 0; i < 5; i++) {
        newId += chars.charAt(Math.floor(Math.random() * chars.length))
      }

      // Check if ID already exists
      isUnique = !users.some(user => user.id === newId)
      attempts++
    }

    // If we couldn't generate a unique ID after max attempts, add timestamp suffix
    if (!isUnique) {
      const timestamp = Date.now().toString(36).toUpperCase().slice(-2)
      newId = newId.slice(0, 3) + timestamp
    }

    return newId
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)

    // Generate unique ID for the user (optimistic generation)
    const uniqueId = generateUniqueId()

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: uniqueId,
          ...formData
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Registration failed')
      }

      // Keep saving to localStorage for fail-safe / legacy support if needed, 
      // or remove it. For now, we rely on backend.

      setIsSubmitting(false)
      alert(`Registration successful! Your unique user ID is: ${uniqueId}\n\nPlease sign in to continue.`)
      navigate('/sign-in')

    } catch (error) {
      setIsSubmitting(false)
      setErrors({
        general: error.message || 'Something went wrong. Please try again.'
      })
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <Card className="register-card">
          <div className="register-header">
            <GraduationCap size={48} className="register-icon" />
            <h1>Create Account</h1>
            <p>Join Jay Dee Coaching Academy to access exclusive resources</p>
          </div>

          {errors.general && (
            <div className="error-alert">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label>
                <User size={18} />
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={errors.fullName ? 'error' : ''}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>

            <div className="form-group">
              <label>
                <User size={18} />
                Father Name
              </label>
              <input
                type="text"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                placeholder="Enter father's name"
                className={errors.fatherName ? 'error' : ''}
              />
              {errors.fatherName && <span className="error-message">{errors.fatherName}</span>}
            </div>

            <div className="form-group">
              <label>
                <User size={18} />
                Mother Name
              </label>
              <input
                type="text"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                placeholder="Enter mother's name"
                className={errors.motherName ? 'error' : ''}
              />
              {errors.motherName && <span className="error-message">{errors.motherName}</span>}
            </div>

            <div className="form-group">
              <label>
                <Mail size={18} />
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>
                <Phone size={18} />
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter 10-digit phone number"
                maxLength="10"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label>
                <Phone size={18} />
                Alternate Mobile No
              </label>
              <input
                type="tel"
                name="alternateMobile"
                value={formData.alternateMobile}
                onChange={handleChange}
                placeholder="Enter alternate 10-digit phone number (optional)"
                maxLength="10"
                className={errors.alternateMobile ? 'error' : ''}
              />
              {errors.alternateMobile && <span className="error-message">{errors.alternateMobile}</span>}
            </div>

            <div className="form-group">
              <label>
                Date of Birth *
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className={errors.dateOfBirth ? 'error' : ''}
              />
              {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
            </div>

            <div className="form-group">
              <label>
                Exam of Interest *
              </label>
              <select
                name="examInterest"
                value={formData.examInterest}
                onChange={handleChange}
                className={errors.examInterest ? 'error' : ''}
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
              </select>
              {errors.examInterest && <span className="error-message">{errors.examInterest}</span>}
            </div>

            <div className="form-group">
              <label>
                <Lock size={18} />
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password (min 6 characters)"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label>
                <Lock size={18} />
                Confirm Password *
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>

            <div className="form-actions">
              <Button
                type="submit"
                variant="primary"
                className="register-button"
                disabled={isSubmitting}
              >
                <UserPlus size={20} />
                {isSubmitting ? 'Registering...' : 'Create Account'}
              </Button>

              <Button
                type="button"
                variant="outline"
                className="reset-button"
                onClick={() => {
                  setFormData({
                    fullName: '',
                    fatherName: '',
                    motherName: '',
                    email: '',
                    phone: '',
                    alternateMobile: '',
                    password: '',
                    confirmPassword: '',
                    examInterest: '',
                    dateOfBirth: ''
                  })
                  setErrors({})
                }}
                disabled={isSubmitting}
                style={{ marginLeft: '1rem' }}
              >
                Reset
              </Button>
            </div>
          </form>

          <div className="register-footer">
            <p>Already have an account? <Link to="/sign-in">Sign In</Link></p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Register


