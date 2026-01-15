import { Mail, Phone, MapPin, Facebook, Instagram, MessageCircle, ExternalLink } from 'lucide-react'
import './ContactUs.css'

const ContactUs = () => {
  const email1 = 'sample@gmail.com'
  const email2 = 'sample1@gmail.com'
  const phone1 = '4444789222'
  const phone2 = '5940109777'
  const address = 'No:007 rocky garden 01 Street, randy city-123456.'
  
  // Social media links - update these with actual links
  const facebookLink = 'https://www.facebook.com/jaydeecoaching'
  const instagramLink = 'https://www.instagram.com/jaydeecoaching'
  const whatsappLink = `https://wa.me/91${phone1}`
  const locationLink = 'https://maps.google.com/?q=No:007+rocky+garden+01+Street,+randy+city-123456'

  return (
    <div className="contact-us">
      <div className="contact-section">
        <h3>
          <Mail size={20} />
          Email
        </h3>
        <div className="contact-info">
          <a href={`mailto:${email1}`}>{email1}</a>
          <a href={`mailto:${email2}`}>{email2}</a>
        </div>
      </div>

      <div className="contact-section">
        <h3>
          <Phone size={20} />
          Phone
        </h3>
        <div className="contact-info">
          <a href={`tel:+91${phone1}`}>+91 {phone1}</a>
          <a href={`tel:+91${phone2}`}>+91 {phone2}</a>
        </div>
      </div>

      <div className="contact-section">
        <h3>
          <MapPin size={20} />
          Address
        </h3>
        <div className="contact-info">
          <p>{address}</p>
          <a 
            href={locationLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="location-link"
          >
            <ExternalLink size={16} />
            View on Google Maps
          </a>
        </div>
      </div>

      <div className="contact-section">
        <h3>Follow Us</h3>
        <div className="social-links">
          <a 
            href={facebookLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link facebook"
            aria-label="Facebook"
          >
            <Facebook size={24} />
            <span>Facebook</span>
          </a>
          <a 
            href={instagramLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link instagram"
            aria-label="Instagram"
          >
            <Instagram size={24} />
            <span>Instagram</span>
          </a>
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="social-link whatsapp"
            aria-label="WhatsApp"
          >
            <MessageCircle size={24} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export default ContactUs






