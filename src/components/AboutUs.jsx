import { GraduationCap, Target, Users, Award } from 'lucide-react'
import './AboutUs.css'

const AboutUs = () => {
  return (
    <div className="about-us">
      <div className="about-header">
        <GraduationCap size={48} className="about-icon" />
        <h2>Jay Dee Coaching Academy</h2>
      </div>

      <div className="about-content">
        <section className="about-section">
          <h3>
            <Target size={24} />
            Our Mission
          </h3>
          <p>
            At Jay Dee Coaching Academy, we are committed to providing comprehensive 
            exam preparation resources and guidance to help students achieve their 
            academic and career goals. We strive to make quality education accessible 
            to all aspiring candidates.
          </p>
        </section>

        <section className="about-section">
          <h3>
            <Users size={24} />
            Who We Are
          </h3>
          <p>
            Jay Dee Coaching Academy is a premier educational platform dedicated to 
            helping students prepare for various competitive exams including government, 
            public, and private sector examinations. We offer a wide range of resources 
            including mock tests, study materials, and current affairs updates.
          </p>
        </section>

        <section className="about-section">
          <h3>
            <Award size={24} />
            What We Offer
          </h3>
          <ul className="features-list">
            <li>Comprehensive exam information and updates</li>
            <li>Extensive mock test series with unique questions</li>
            <li>Quality study materials and preparation resources</li>
            <li>Current affairs and latest exam notifications</li>
            <li>Coaching center directory and information</li>
            <li>Interactive test-taking interface with detailed results</li>
          </ul>
        </section>

        <section className="about-section">
          <h3>Our Commitment</h3>
          <p>
            We are dedicated to providing accurate, up-to-date information and 
            high-quality educational resources. Our platform is designed to support 
            students at every step of their exam preparation journey, from initial 
            planning to final success.
          </p>
        </section>
      </div>
    </div>
  )
}

export default AboutUs






