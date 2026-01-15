import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-brand">
            <GraduationCap size={24} />
            <h3>Jay Dee Coaching Academy</h3>
          </div>
          <p>Your comprehensive platform for exam preparation, coaching centers, and study resources.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/exams">Exams</a></li>
            <li><a href="/coaching-centers">Coaching Centers</a></li>
            <li><a href="/mock-tests">Mock Tests</a></li>
            <li><a href="/preparation-materials">Materials</a></li>
            <li><a href="/current-affairs">Current Affairs</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <ul>
            <li>
              <Mail size={16} />
              <a href="mailto:sample@gmail.com">sample@gmail.com</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:sample1@gmail.com">sample1@gmail.com</a>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+914444789222">+91 4444789222</a>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+915940109777">+91 5940109777</a>
            </li>
            <li>
              <MapPin size={16} />
              <span>No:007 rocky garden 01 Street, randy city-123456.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} Jay Dee Coaching Academy. All rights reserved.
        </p>
        <p className="footer-note">
          This website is designed for educational purposes. All content is provided for informational use only.
        </p>
      </div>
    </footer>
  )
}

export default Footer






