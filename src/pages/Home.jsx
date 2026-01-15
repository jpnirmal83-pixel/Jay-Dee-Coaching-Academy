import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'
import { BookOpen, Building2, FileText, Newspaper, GraduationCap, TrendingUp } from 'lucide-react'
import Card from '../components/Card'
import './Home.css'

const Home = () => {
  const { exams, coachingCenters, mockTests, preparationMaterials, currentAffairs } = useData()

  const stats = [
    {
      icon: <GraduationCap size={32} />,
      label: 'Total Exams',
      value: exams.length,
      color: 'var(--primary)',
      link: '/exams'
    },
    {
      icon: <Building2 size={32} />,
      label: 'Coaching Centers',
      value: coachingCenters.length,
      color: 'var(--secondary)',
      link: '/coaching-centers'
    },
    {
      icon: <FileText size={32} />,
      label: 'Mock Tests',
      value: mockTests.length,
      color: 'var(--info)',
      link: '/mock-tests'
    },
    {
      icon: <BookOpen size={32} />,
      label: 'Study Materials',
      value: preparationMaterials.length,
      color: 'var(--success)',
      link: '/preparation-materials'
    },
    {
      icon: <Newspaper size={32} />,
      label: 'Current Affairs',
      value: currentAffairs.length,
      color: 'var(--warning)',
      link: '/current-affairs'
    }
  ]

  const examTypes = {
    government: exams.filter(e => e.type === 'government').length,
    public: exams.filter(e => e.type === 'public').length,
    private: exams.filter(e => e.type === 'private').length
  }

  return (
    <div className="home">
      <div className="exam-marquee">
        <div className="exam-marquee-track">
          <span>
            UPSC Civil Services • SSC CGL • CAT • TNPSC • IBPS PO • IBPS Clerk • RBI Grade A • RRB Assistant • NTPC • IIT • JEE • NEET •
            Defense NDA • TRB PG Assistant • TNUSRB SI/PC • Python • SQL • AI and ML • Data Analyst • Data Engineer • Data Scientist •
            Cloud • Cyber Security • Deep Learning
          </span>
          <span>
            UPSC Civil Services • SSC CGL • CAT • TNPSC • IBPS PO • IBPS Clerk • RBI Grade A • RRB Assistant • NTPC • IIT • JEE • NEET •
            Defense NDA • TRB PG Assistant • TNUSRB SI/PC • Python • SQL • AI and ML • Data Analyst • Data Engineer • Data Scientist •
            Cloud • Cyber Security • Deep Learning
          </span>
        </div>
      </div>

      <div className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Shaping Successful Careers in Government &amp; Competitive Exams</h1>
            <p>
              Join thousands of aspirants who trust Jay Dee Coaching Academy for structured classes,
              expert faculty and exam-focused preparation for UPSC, TNPSC, SSC, Banking, NEET, JEE,
              TRB, TNUSRB, Defence, Data Science, Cloud, AI &amp; ML and more.
            </p>
            <div className="hero-cta">
              <Link to="/register" className="hero-btn primary">Register Free</Link>
              <Link to="/sign-in" className="hero-btn outline">Sign In</Link>
            </div>
          </div>
          <div className="hero-media">
            <div className="hero-image-card">
              <img src="/src/assets/hero_bg.png" alt="Students learning in a modern classroom" className="hero-image-img" />
              <p className="hero-caption">Learn in a calm, focused environment with expert mentors by your side.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <Link key={index} to={stat.link} className="stat-card">
            <div className="stat-icon" style={{ color: stat.color }}>
              {stat.icon}
            </div>
            <div className="stat-content">
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
            <TrendingUp size={20} className="stat-arrow" />
          </Link>
        ))}
      </div>

      <div className="sections-grid">
        <Card className="section-card">
          <h2>Exam Categories</h2>
          <div className="exam-types">
            <div className="exam-type">
              <span className="type-label">Government</span>
              <span className="type-count">{examTypes.government}</span>
            </div>
            <div className="exam-type">
              <span className="type-label">Public</span>
              <span className="type-count">{examTypes.public}</span>
            </div>
            <div className="exam-type">
              <span className="type-label">Private</span>
              <span className="type-count">{examTypes.private}</span>
            </div>
          </div>
        </Card>

        <Card className="section-card">
          <h2>Quick Links</h2>
          <div className="quick-links">
            <Link to="/exams" className="quick-link">Browse All Exams</Link>
            <Link to="/coaching-centers" className="quick-link">Find Coaching Centers</Link>
            <Link to="/mock-tests" className="quick-link">Take Mock Tests</Link>
            <Link to="/preparation-materials" className="quick-link">Download Materials</Link>
            <Link to="/current-affairs" className="quick-link">Read Current Affairs</Link>
          </div>
        </Card>
      </div>

      <div className="feature-images-section">
        <div className="feature-image-card">
          <img src="/src/assets/study_group.png" alt="Students discussing in library" />
          <div className="feature-content">
            <h3>Collaborative Learning</h3>
            <p>Join study groups and peer discussions to enhance your understanding.</p>
          </div>
        </div>
        <div className="feature-image-card">
          <img src="/src/assets/test_taking.png" alt="Student taking online test" />
          <div className="feature-content">
            <h3>Online Mock Tests</h3>
            <p>Practice with our state-of-the-art online testing platform from anywhere.</p>
          </div>
        </div>
      </div>

      <div className="recent-section">
        <h2>Recent Updates</h2>
        <div className="recent-items">
          {exams.slice(0, 3).map(exam => (
            <Card key={exam.id} className="recent-item">
              <h3>{exam.name}</h3>
              <p className="exam-type-badge">{exam.type}</p>
              <p className="exam-description">{exam.description}</p>
            </Card>
          ))}
        </div>
      </div>

      <div className="showcase-section">
        <h2>Why Students Choose Jay Dee Coaching Academy</h2>
        <div className="showcase-grid">
          <Card className="showcase-card">
            <h3>Expert Faculty &amp; Personal Mentoring</h3>
            <p>Learn from experienced faculty with a track record of guiding toppers in UPSC, TNPSC, SSC, NEET and JEE.</p>
          </Card>
          <Card className="showcase-card">
            <h3>Modern Classrooms &amp; Smart Learning</h3>
            <p>Digital classrooms, regular online tests, recorded sessions and high-quality PDFs to support every learner.</p>
          </Card>
          <Card className="showcase-card">
            <h3>Result-Oriented Test Series</h3>
            <p>Topic-wise, sectional and full-length mock tests with detailed analytics to track your performance.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default Home

