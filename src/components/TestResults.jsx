import { CheckCircle, XCircle, Clock, Award, TrendingUp, ArrowLeft } from 'lucide-react'
import Button from './Button'
import Card from './Card'
import './TestResults.css'

const TestResults = ({ results, onBack, onReview }) => {
  const { testTitle, totalQuestions, correct, incorrect, unattempted, score, timeTaken, answers, questions } = results

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success)'
    if (score >= 60) return 'var(--warning)'
    return 'var(--danger)'
  }

  const getGrade = (score) => {
    if (score >= 90) return 'Excellent'
    if (score >= 80) return 'Very Good'
    if (score >= 70) return 'Good'
    if (score >= 60) return 'Average'
    if (score >= 50) return 'Below Average'
    return 'Needs Improvement'
  }

  return (
    <div className="test-results">
      <div className="results-header">
        <h1>Test Results</h1>
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Tests
        </Button>
      </div>

      <div className="results-summary">
        <Card className="summary-card main-score">
          <div className="score-circle" style={{ borderColor: getScoreColor(score) }}>
            <div className="score-value" style={{ color: getScoreColor(score) }}>
              {score}%
            </div>
            <div className="score-label">Score</div>
          </div>
          <div className="score-details">
            <h2>{testTitle}</h2>
            <div className="grade-badge" style={{ backgroundColor: getScoreColor(score) }}>
              <Award size={18} />
              {getGrade(score)}
            </div>
          </div>
        </Card>

        <div className="stats-grid">
          <Card className="stat-card correct">
            <CheckCircle size={32} />
            <div className="stat-value">{correct}</div>
            <div className="stat-label">Correct</div>
          </Card>
          <Card className="stat-card incorrect">
            <XCircle size={32} />
            <div className="stat-value">{incorrect}</div>
            <div className="stat-label">Incorrect</div>
          </Card>
          <Card className="stat-card unattempted">
            <Clock size={32} />
            <div className="stat-value">{unattempted}</div>
            <div className="stat-label">Unattempted</div>
          </Card>
          <Card className="stat-card time">
            <TrendingUp size={32} />
            <div className="stat-value">{formatTime(timeTaken)}</div>
            <div className="stat-label">Time Taken</div>
          </Card>
        </div>
      </div>

      <div className="detailed-results">
        <h2>Question Review</h2>
        <div className="questions-review">
          {questions.map((question, index) => {
            const userAnswer = answers[question.id]
            const isCorrect = userAnswer === question.correctAnswer
            const isUnattempted = userAnswer === undefined

            return (
              <Card key={question.id} className={`question-review-card ${isCorrect ? 'correct' : isUnattempted ? 'unattempted' : 'incorrect'}`}>
                <div className="question-review-header">
                  <div className="question-review-number">
                    Question {index + 1}
                    {isCorrect && <CheckCircle size={20} className="result-icon correct-icon" />}
                    {!isCorrect && !isUnattempted && <XCircle size={20} className="result-icon incorrect-icon" />}
                    {isUnattempted && <Clock size={20} className="result-icon unattempted-icon" />}
                  </div>
                  <div className={`status-badge ${isCorrect ? 'correct' : isUnattempted ? 'unattempted' : 'incorrect'}`}>
                    {isCorrect ? 'Correct' : isUnattempted ? 'Unattempted' : 'Incorrect'}
                  </div>
                </div>
                <div className="question-review-text">
                  {question.question}
                </div>
                <div className="question-review-options">
                  {question.options.map((option, optIndex) => {
                    const isUserAnswer = userAnswer === optIndex
                    const isCorrectAnswer = question.correctAnswer === optIndex
                    let optionClass = 'option-review'
                    
                    if (isCorrectAnswer) {
                      optionClass += ' correct-answer'
                    } else if (isUserAnswer && !isCorrect) {
                      optionClass += ' wrong-answer'
                    }

                    return (
                      <div key={optIndex} className={optionClass}>
                        <span className="option-label">{String.fromCharCode(65 + optIndex)}.</span>
                        <span className="option-text">{option}</span>
                        {isCorrectAnswer && <CheckCircle size={18} className="correct-mark" />}
                        {isUserAnswer && !isCorrect && <XCircle size={18} className="wrong-mark" />}
                      </div>
                    )
                  })}
                </div>
                {!isCorrect && (
                  <div className="explanation">
                    <strong>Correct Answer:</strong> {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      </div>

      <div className="results-actions">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Tests
        </Button>
        <Button variant="primary" onClick={onReview}>
          Review Answers
        </Button>
      </div>
    </div>
  )
}

export default TestResults










