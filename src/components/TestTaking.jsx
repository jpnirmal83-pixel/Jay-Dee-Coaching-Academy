import { useState, useEffect, useCallback, useRef } from 'react'
import { Clock, CheckCircle, XCircle, ArrowLeft, ArrowRight, Flag } from 'lucide-react'
import Button from './Button'
import './TestTaking.css'

const TestTaking = ({ test, questions, onComplete, onExit }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(test.duration * 60) // Convert to seconds
  const [flaggedQuestions, setFlaggedQuestions] = useState(new Set())
  const [isSubmitting, setIsSubmitting] = useState(false)
  const answersRef = useRef({})
  const questionsRef = useRef(questions)

  // Update refs when they change
  useEffect(() => {
    answersRef.current = answers
  }, [answers])

  useEffect(() => {
    questionsRef.current = questions
  }, [questions])

  const handleSubmit = useCallback(() => {
    if (isSubmitting) return
    
    setIsSubmitting(true)
    // Calculate results using refs to avoid dependency issues
    const currentAnswers = answersRef.current
    const currentQuestions = questionsRef.current
    
    let correct = 0
    let incorrect = 0
    let unattempted = 0

    currentQuestions.forEach((question) => {
      const userAnswer = currentAnswers[question.id]
      if (userAnswer === undefined) {
        unattempted++
      } else if (userAnswer === question.correctAnswer) {
        correct++
      } else {
        incorrect++
      }
    })

    const totalQuestions = currentQuestions.length
    const score = (correct / totalQuestions) * 100
    const timeTaken = test.duration * 60 - timeRemaining

    const results = {
      testId: test.id,
      testTitle: test.title,
      totalQuestions,
      correct,
      incorrect,
      unattempted,
      score: Math.round(score * 100) / 100,
      timeTaken,
      answers: { ...currentAnswers },
      questions: [...currentQuestions]
    }

    onComplete(results)
  }, [isSubmitting, test.id, test.title, test.duration, timeRemaining, onComplete])

  useEffect(() => {
    if (timeRemaining <= 0 && !isSubmitting) {
      handleSubmit()
      return
    }

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining, isSubmitting, handleSubmit])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleFlagQuestion = (questionId) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev)
      if (newSet.has(questionId)) {
        newSet.delete(questionId)
      } else {
        newSet.add(questionId)
      }
      return newSet
    })
  }

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleQuestionClick = (index) => {
    setCurrentQuestionIndex(index)
  }

  // Validate questions array
  if (!questions || questions.length === 0) {
    return (
      <div className="test-taking">
        <div className="error-message">
          <h2>No Questions Available</h2>
          <p>This test does not have any questions available. Please contact support.</p>
          <Button variant="primary" onClick={onExit}>
            Go Back
          </Button>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const currentAnswer = answers[currentQuestion.id]
  const answeredCount = Object.keys(answers).length
  const flaggedCount = flaggedQuestions.size

  return (
    <div className="test-taking">
      <div className="test-header-bar">
        <div className="test-info">
          <h2>{test.title}</h2>
          <div className="test-meta">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span className="time-remaining">
              <Clock size={18} />
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>
        <Button variant="danger" onClick={onExit}>
          Exit Test
        </Button>
      </div>

      <div className="test-content">
        <div className="question-panel">
          <div className="question-header">
            <div className="question-number">
              Question {currentQuestionIndex + 1}
            </div>
            <button
              className={`flag-button ${flaggedQuestions.has(currentQuestion.id) ? 'flagged' : ''}`}
              onClick={() => handleFlagQuestion(currentQuestion.id)}
              title="Flag for review"
            >
              <Flag size={18} />
            </button>
          </div>
          
          <div className="question-text">
            {currentQuestion.question}
          </div>

          <div className="options">
            {currentQuestion.options.map((option, index) => (
              <label
                key={index}
                className={`option ${currentAnswer === index ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`question-${currentQuestion.id}`}
                  value={index}
                  checked={currentAnswer === index}
                  onChange={() => handleAnswerSelect(currentQuestion.id, index)}
                />
                <span className="option-label">{String.fromCharCode(65 + index)}.</span>
                <span className="option-text">{option}</span>
              </label>
            ))}
          </div>

          <div className="question-navigation">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
            >
              <ArrowLeft size={18} />
              Previous
            </Button>
            {currentQuestionIndex < questions.length - 1 ? (
              <Button variant="primary" onClick={handleNext}>
                Next
                <ArrowRight size={18} />
              </Button>
            ) : (
              <Button variant="success" onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Test'}
              </Button>
            )}
          </div>
        </div>

        <div className="question-palette">
          <div className="palette-header">
            <h3>Question Palette</h3>
            <div className="palette-stats">
              <span>Answered: {answeredCount}/{questions.length}</span>
              <span>Flagged: {flaggedCount}</span>
            </div>
          </div>
          <div className="palette-grid">
            {questions.map((question, index) => {
              const isAnswered = answers[question.id] !== undefined
              const isFlagged = flaggedQuestions.has(question.id)
              const isCurrent = index === currentQuestionIndex
              
              return (
                <button
                  key={question.id}
                  className={`palette-item ${isCurrent ? 'current' : ''} ${isAnswered ? 'answered' : ''} ${isFlagged ? 'flagged' : ''}`}
                  onClick={() => handleQuestionClick(index)}
                >
                  {index + 1}
                </button>
              )
            })}
          </div>
          <div className="palette-legend">
            <div className="legend-item">
              <span className="legend-color answered"></span>
              <span>Answered</span>
            </div>
            <div className="legend-item">
              <span className="legend-color flagged"></span>
              <span>Flagged</span>
            </div>
            <div className="legend-item">
              <span className="legend-color current"></span>
              <span>Current</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TestTaking

