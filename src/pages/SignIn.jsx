import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, Mail, Lock, GraduationCap, RotateCcw } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import './SignIn.css'

const SignIn = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Login failed')
      }

      // Save logged in user
      localStorage.setItem('currentUser', JSON.stringify(data.user))

      setIsSubmitting(false)
      alert('Sign in successful!')
      // Trigger custom event to update navbar
      window.dispatchEvent(new Event('userLoggedIn'))
      navigate('/')

    } catch (error) {
      setIsSubmitting(false)
      setErrors({
        general: error.message || 'Invalid email or password. Please try again.'
      })
    }
  }

  const handleReset = (e) => {
    e.preventDefault()
    setFormData({
      email: '',
      password: ''
    })
    setErrors({})
  }

  return (
    <div className="signin-page">
      <div className="signin-container">
        <Card className="signin-card">
          <div className="signin-header">
            <GraduationCap size={48} className="signin-icon" />
            <h1>Welcome Back</h1>
            <p>Sign in to access your account</p>
          </div>

          {errors.general && (
            <div className="error-alert">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="signin-form">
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
                <Lock size={18} />
                Password *
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <Link to="#" className="forgot-password">Forgot Password?</Link>
            </div>

            <div className="form-actions">
              <Button
                type="button"
                variant="outline"
                onClick={handleReset}
                className="reset-button"
                disabled={isSubmitting}
              >
                <RotateCcw size={18} />
                Reset
              </Button>
              <Button
                type="submit"
                variant="primary"
                className="signin-button"
                disabled={isSubmitting}
              >
                <LogIn size={20} />
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </Button>
            </div>
          </form>

          <div className="signin-footer">
            <p>Don't have an account? <Link to="/register">Register Now</Link></p>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SignIn






