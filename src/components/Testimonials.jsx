import './Testimonials.css'

const testimonials = [
  {
    name: 'Arjun Kumar',
    exam: 'UPSC Civil Services',
    message:
      'Jay Dee Coaching Academy helped me clear my prelims in the first attempt. The test series and doubt sessions were very effective.'
  },
  {
    name: 'Priya Sharma',
    exam: 'NEET',
    message:
      'The biology faculty and weekly mock tests gave me the confidence to score above 650 in NEET.'
  },
  {
    name: 'Rahul Verma',
    exam: 'SSC CGL',
    message:
      'Quant and Reasoning shortcuts shared by the mentors saved me a lot of time in the actual exam.'
  },
  {
    name: 'Sneha R',
    exam: 'TNPSC Group 2',
    message:
      'The current affairs classes and daily practice questions were very helpful for my TNPSC preparation.'
  }
]

const Testimonials = () => {
  return (
    <div className="testimonials">
      <p className="subtitle">
        Hear from our successful students and parents about their experience with Jay Dee Coaching Academy.
      </p>
      <div className="testimonials-list">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <p className="testimonial-message">“{t.message}”</p>
            <div className="testimonial-meta">
              <span className="testimonial-name">{t.name}</span>
              <span className="testimonial-exam">{t.exam}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Testimonials