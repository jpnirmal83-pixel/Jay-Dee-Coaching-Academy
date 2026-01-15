import { Link, useLocation } from 'react-router-dom'
import { GraduationCap, Menu, X, ChevronDown, UserPlus, LogIn, Shield, LogOut } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Modal from './Modal'
import ContactUs from './ContactUs'
import AboutUs from './AboutUs'
import Testimonials from './Testimonials'
import FAQ from './FAQ'
import './Navbar.css'

const Navbar = () => {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isContactUsOpen, setIsContactUsOpen] = useState(false)
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false)
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false)
  const [isFaqOpen, setIsFaqOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const dropdownRef = useRef(null)
  const dropdownButtonRef = useRef(null)
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 })
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/exams', label: 'Exams' },
    { path: '/coaching-centers', label: 'Coaching Centers' },
    { path: '/mock-tests', label: 'Mock Tests' },
    { path: '/preparation-materials', label: 'Materials' },
    { path: '/current-affairs', label: 'Current Affairs' }
  ]

  // Check if user is logged in
  useEffect(() => {
    const checkAuth = () => {
      const currentUser = localStorage.getItem('currentUser')
      setIsLoggedIn(!!currentUser)
    }
    checkAuth()
    // Listen for storage changes (e.g., when user logs in from another tab)
    window.addEventListener('storage', checkAuth)
    // Listen for custom event when user logs in
    window.addEventListener('userLoggedIn', checkAuth)
    // Also check on focus (when user returns to tab)
    window.addEventListener('focus', checkAuth)
    return () => {
      window.removeEventListener('storage', checkAuth)
      window.removeEventListener('userLoggedIn', checkAuth)
      window.removeEventListener('focus', checkAuth)
    }
  }, [])

  // Check auth state when location changes
  useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')
    setIsLoggedIn(!!currentUser)
  }, [location])

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Update dropdown position when opened
  useEffect(() => {
    if (isDropdownOpen && dropdownButtonRef.current && !isMobile) {
      const rect = dropdownButtonRef.current.getBoundingClientRect()
      setDropdownPosition({
        top: rect.bottom + window.scrollY + 8,
        right: window.innerWidth - rect.right
      })
    }
  }, [isDropdownOpen, isMobile])

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target) &&
          dropdownButtonRef.current && !dropdownButtonRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDropdownOpen])

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    setIsLoggedIn(false)
    setIsDropdownOpen(false)
    setIsMobileMenuOpen(false)
    window.location.href = '/'
  }

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-brand">
            <GraduationCap size={28} />
            <span>Jay Dee Coaching Academy</span>
          </Link>
          
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <ul className={`navbar-nav ${isMobileMenuOpen ? 'active' : ''}`}>
            {navItems.map(item => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={location.pathname === item.path ? 'active' : ''}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                className="navbar-button"
                onClick={() => {
                  setIsAboutUsOpen(true)
                  setIsMobileMenuOpen(false)
                }}
              >
                About Us
              </button>
            </li>
            <li>
              <button
                className="navbar-button"
                onClick={() => {
                  setIsContactUsOpen(true)
                  setIsMobileMenuOpen(false)
                }}
              >
                Contact Us
              </button>
            </li>
            <li className="dropdown-container" ref={dropdownRef}>
              <button
                ref={dropdownButtonRef}
                className="navbar-button dropdown-button"
                onClick={() => {
                  setIsDropdownOpen(!isDropdownOpen)
                  setIsMobileMenuOpen(false)
                }}
              >
                Apply Online
                <ChevronDown size={16} className={isDropdownOpen ? 'rotate' : ''} />
              </button>
              {isMobile && isDropdownOpen && (
                <div className="dropdown-menu dropdown-menu-mobile">
                  <Link 
                    to="/register" 
                    className="dropdown-item"
                    onClick={() => {
                      setIsDropdownOpen(false)
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    <UserPlus size={18} />
                    <span>Register</span>
                  </Link>
                  {!isLoggedIn ? (
                    <Link 
                      to="/sign-in" 
                      className="dropdown-item"
                      onClick={() => {
                        setIsDropdownOpen(false)
                        setIsMobileMenuOpen(false)
                      }}
                    >
                      <LogIn size={18} />
                      <span>Sign In</span>
                    </Link>
                  ) : (
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  )}
                  <Link 
                    to="/admin" 
                    className="dropdown-item"
                    onClick={() => {
                      setIsDropdownOpen(false)
                      setIsMobileMenuOpen(false)
                    }}
                  >
                    <Shield size={18} />
                    <span>Admin</span>
                  </Link>
                </div>
              )}
            </li>
            <li>
              <button
                className="navbar-button"
                onClick={() => {
                  setIsTestimonialsOpen(true)
                  setIsMobileMenuOpen(false)
                }}
              >
                Testimonials
              </button>
            </li>
            <li>
              <button
                className="navbar-button"
                onClick={() => {
                  setIsFaqOpen(true)
                  setIsMobileMenuOpen(false)
                }}
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <Modal isOpen={isContactUsOpen} onClose={() => setIsContactUsOpen(false)} title="Contact Us">
        <ContactUs />
      </Modal>

      <Modal isOpen={isAboutUsOpen} onClose={() => setIsAboutUsOpen(false)} title="About Us">
        <AboutUs />
      </Modal>

      <Modal isOpen={isTestimonialsOpen} onClose={() => setIsTestimonialsOpen(false)} title="Student Testimonials">
        <Testimonials />
      </Modal>

      <Modal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} title="Frequently Asked Questions">
        <FAQ />
      </Modal>

      {isDropdownOpen && !isMobile && createPortal(
        <div 
          className="dropdown-menu dropdown-menu-portal" 
          onClick={(e) => e.stopPropagation()}
          onMouseDown={(e) => e.stopPropagation()}
          style={{ 
            position: 'fixed',
            top: `${dropdownPosition.top}px`,
            right: `${dropdownPosition.right}px`,
            zIndex: 10000
          }}
        >
          <Link 
            to="/register" 
            className="dropdown-item"
            onClick={(e) => {
              e.stopPropagation()
              setIsDropdownOpen(false)
              setIsMobileMenuOpen(false)
            }}
          >
            <UserPlus size={18} />
            <span>Register</span>
          </Link>
          {!isLoggedIn ? (
            <Link 
              to="/sign-in" 
              className="dropdown-item"
              onClick={(e) => {
                e.stopPropagation()
                setIsDropdownOpen(false)
                setIsMobileMenuOpen(false)
              }}
            >
              <LogIn size={18} />
              <span>Sign In</span>
            </Link>
          ) : (
            <button
              className="dropdown-item"
              onClick={(e) => {
                e.stopPropagation()
                handleLogout()
              }}
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          )}
          <Link 
            to="/admin" 
            className="dropdown-item"
            onClick={(e) => {
              e.stopPropagation()
              setIsDropdownOpen(false)
              setIsMobileMenuOpen(false)
            }}
          >
            <Shield size={18} />
            <span>Admin</span>
          </Link>
        </div>,
        document.body
      )}
    </>
  )
}

export default Navbar

