import './FAQ.css'

const faqs = [
  {
    question: 'Which exams does Jay Dee Coaching Academy support?',
    answer:
      'We provide guidance for UPSC, TNPSC, SSC, Banking, Railway, NEET, JEE, IIT, TRB, TNUSRB, Defence exams and new-age careers like Data Science, Cloud, AI & ML.'
  },
  {
    question: 'Do you provide online classes and recorded sessions?',
    answer:
      'Yes, we offer both classroom and live online batches. All important classes are recorded and shared with students for revision.'
  },
  {
    question: 'Is there any scholarship or fee concession available?',
    answer:
      'Yes, meritorious and economically weaker students can avail scholarships and flexible installment options after a simple screening test.'
  },
  {
    question: 'How do I register for mock tests and study materials?',
    answer:
      'You can use the \"Apply Online\" button on the header to register for a free account and then access mock tests and downloadable study materials.'
  },
  {
    question: 'Where is Jay Dee Coaching Academy located?',
    answer:
      'Our main centre is located at No:007 rocky garden 01 Street, randy city-123456, with partner institutes across Tamil Nadu.'
  }
]

const FAQ = () => {
  return (
    <div className="faq">
      <p className="subtitle">
        Find quick answers to the most common questions asked by students and parents.
      </p>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <div key={index} className="faq-item">
            <h4 className="faq-question">{item.question}</h4>
            <p className="faq-answer">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FAQ