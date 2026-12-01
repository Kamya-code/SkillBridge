
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  Flag,
  RotateCcw,
  X,
  AlertCircle,
  Award,
  BookOpen,
  Code2,
  Database,
  Globe,
  Trophy,
  Home,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import './SkillAssessment.css'

const STORAGE_KEY = 'skillbridgeAssessmentProgress'
const RESULTS_KEY = 'skillbridgeSkillScores'
const HISTORY_KEY = 'skillbridgeAssessmentHistory'
const ACTIVITIES_KEY = 'skillbridgeActivities'
const TOTAL_TIME = 600

const quizData = {
  'C++': [
    {
      question: 'Which of the following is used to define a class in C++?',
      options: ['struct', 'class', 'define', 'object'],
      answer: 'class',
      explanation: 'The class keyword is used to define a class in C++.'
    },
    {
      question: 'Which concept allows the same function name with different parameters?',
      options: ['Inheritance', 'Encapsulation', 'Polymorphism', 'Abstraction'],
      answer: 'Polymorphism',
      explanation: 'Function overloading is an example of compile-time polymorphism.'
    },
    {
      question: 'Which operator is used to access members through a pointer?',
      options: ['.', '->', '::', '&'],
      answer: '->',
      explanation: 'The arrow operator (->) accesses class or structure members through a pointer.'
    },
    {
      question: 'Which data structure follows LIFO?',
      options: ['Queue', 'Array', 'Stack', 'Linked List'],
      answer: 'Stack',
      explanation: 'Stack follows Last In, First Out (LIFO).'
    },
    {
      question: 'Which function is automatically called when an object is created?',
      options: ['Destructor', 'Constructor', 'Main', 'Virtual function'],
      answer: 'Constructor',
      explanation: 'A constructor initializes an object when it is created.'
    }
  ],

  Python: [
    {
      question: 'Which symbol is used for comments in Python?',
      options: ['//', '#', '/* */', '--'],
      answer: '#',
      explanation: 'Python uses the hash symbol (#) for single-line comments.'
    },
    {
      question: 'Which data type is mutable in Python?',
      options: ['Tuple', 'String', 'List', 'Integer'],
      answer: 'List',
      explanation: 'Lists are mutable, which means their elements can be changed.'
    },
    {
      question: 'Which keyword is used to define a function?',
      options: ['function', 'define', 'def', 'fun'],
      answer: 'def',
      explanation: 'The def keyword is used to define a function in Python.'
    },
    {
      question: 'What is the output of len("SkillBridge")?',
      options: ['10', '11', '12', '9'],
      answer: '11',
      explanation: 'The string SkillBridge contains 11 characters.'
    },
    {
      question: 'Which library is commonly used for numerical computing?',
      options: ['NumPy', 'Flask', 'Django', 'Tkinter'],
      answer: 'NumPy',
      explanation: 'NumPy is widely used for numerical computing and array operations.'
    }
  ],

  SQL: [
    {
      question: 'Which SQL command is used to retrieve data?',
      options: ['INSERT', 'UPDATE', 'SELECT', 'DELETE'],
      answer: 'SELECT',
      explanation: 'SELECT is used to retrieve records from a database.'
    },
    {
      question: 'Which key uniquely identifies each record in a table?',
      options: ['Foreign Key', 'Primary Key', 'Candidate Key', 'Composite Key'],
      answer: 'Primary Key',
      explanation: 'A primary key uniquely identifies every row in a table.'
    },
    {
      question: 'Which clause is used to filter grouped records?',
      options: ['WHERE', 'ORDER BY', 'HAVING', 'GROUP BY'],
      answer: 'HAVING',
      explanation: 'HAVING filters groups after the GROUP BY operation.'
    },
    {
      question: 'Which command removes all rows but keeps the table structure?',
      options: ['DROP', 'DELETE', 'TRUNCATE', 'REMOVE'],
      answer: 'TRUNCATE',
      explanation: 'TRUNCATE removes all records while keeping the table structure.'
    },
    {
      question: 'Which function returns the number of rows?',
      options: ['SUM()', 'COUNT()', 'TOTAL()', 'NUMBER()'],
      answer: 'COUNT()',
      explanation: 'COUNT() returns the number of rows matching a condition.'
    }
  ],

  'Web Development': [
    {
      question: 'What does HTML stand for?',
      options: [
        'Hyper Text Markup Language',
        'High Text Machine Language',
        'Hyper Transfer Markup Language',
        'Home Tool Markup Language'
      ],
      answer: 'Hyper Text Markup Language',
      explanation: 'HTML stands for Hyper Text Markup Language.'
    },
    {
      question: 'Which CSS property changes text color?',
      options: ['background', 'font-style', 'color', 'text-align'],
      answer: 'color',
      explanation: 'The color property sets the foreground color of text.'
    },
    {
      question: 'Which language is primarily used to add interactivity to web pages?',
      options: ['HTML', 'CSS', 'JavaScript', 'SQL'],
      answer: 'JavaScript',
      explanation: 'JavaScript adds dynamic behavior and interactivity to web pages.'
    },
    {
      question: 'Which HTML tag is used to create a hyperlink?',
      options: ['<link>', '<a>', '<href>', '<url>'],
      answer: '<a>',
      explanation: 'The anchor tag <a> creates hyperlinks.'
    },
    {
      question: 'Which method selects an element by its ID?',
      options: [
        'document.querySelectorAll()',
        'document.getElementById()',
        'document.getElementsByClassName()',
        'document.createElement()'
      ],
      answer: 'document.getElementById()',
      explanation: 'getElementById() selects an element using its unique ID.'
    }
  ]
}

const skillOptions = [
  {
    name: 'C++',
    icon: Code2,
    description: 'Test your programming fundamentals',
    color: 'blue'
  },
  {
    name: 'Python',
    icon: Code2,
    description: 'Evaluate your Python knowledge',
    color: 'teal'
  },
  {
    name: 'SQL',
    icon: Database,
    description: 'Check your database skills',
    color: 'purple'
  },
  {
    name: 'Web Development',
    icon: Globe,
    description: 'Test HTML, CSS and JavaScript',
    color: 'orange'
  }
]

function shuffleQuestions(questions) {
  const shuffled = [...questions]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled.map((question) => {
    const options = [...question.options]

    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[options[i], options[j]] = [options[j], options[i]]
    }

    return { ...question, options }
  })
}

function getSavedAttempt() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch {
    return null
  }
}

function getStoredArray(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

function saveStoredArray(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    return true
  } catch (error) {
    console.error(`Could not save ${key}:`, error)
    return false
  }
}

function CountDown({ seconds }) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return (
    <span>
      {String(minutes).padStart(2, '0')}:
      {String(remainingSeconds).padStart(2, '0')}
    </span>
  )
}

function ScoreRing({ percentage }) {
  const circumference = 2 * Math.PI * 65
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="assessment-score-ring">
      <svg viewBox="0 0 150 150">
        <circle
          cx="75"
          cy="75"
          r="65"
          className="score-ring-background"
        />
        <motion.circle
          cx="75"
          cy="75"
          r="65"
          className="score-ring-progress"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </svg>

      <div className="score-ring-content">
        <strong>{percentage}%</strong>
        <span>Your Score</span>
      </div>
    </div>
  )
}

function ConfettiBurst() {
  return (
    <div className="assessment-confetti">
      {Array.from({ length: 35 }).map((_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${(index % 10) * 0.12}s`,
            animationDuration: `${2 + (index % 4) * 0.4}s`
          }}
        />
      ))}
    </div>
  )
}

export default function SkillAssessment({ onBack }) {
  const [attempt, setAttempt] = useState(getSavedAttempt)

  const [remaining, setRemaining] = useState(() => {
    const saved = getSavedAttempt()

    return saved?.endsAt
      ? Math.max(0, Math.ceil((saved.endsAt - Date.now()) / 1000))
      : TOTAL_TIME
  })

  const [showConfirm, setShowConfirm] = useState(false)
  const [showTabWarning, setShowTabWarning] = useState(false)
  const [showReview, setShowReview] = useState(false)
  const [scoreAnimated, setScoreAnimated] = useState(false)

  const submittedRef = useRef(false)

  const startAssessment = (skill) => {
    const questions = shuffleQuestions(quizData[skill])
    const startedAt = Date.now()

    const newAttempt = {
      attemptId: `${startedAt}-${Math.random().toString(36).slice(2, 9)}`,
      skill,
      questions,
      answers: {},
      marked: [],
      currentQuestion: 0,
      startedAt,
      endsAt: startedAt + TOTAL_TIME * 1000,
      submitted: false,
      submittedAt: null
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newAttempt))
    } catch (error) {
      console.error('Could not save assessment progress:', error)
    }

    setAttempt(newAttempt)
    setRemaining(TOTAL_TIME)
    setShowConfirm(false)
    setShowReview(false)
    setScoreAnimated(false)
    submittedRef.current = false
  }

  const saveAttempt = useCallback((updatedAttempt) => {
    setAttempt(updatedAttempt)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedAttempt))
    } catch (error) {
      console.error('Could not save assessment progress:', error)
    }
  }, [])

  const submitAssessment = useCallback((automatic = false) => {
    if (!attempt || attempt.submitted || submittedRef.current) return

    submittedRef.current = true

    const completedAt = Date.now()

    const updatedAttempt = {
      ...attempt,
      submitted: true,
      submittedAt: completedAt,
      automatic
    }

    const total = updatedAttempt.questions.length

    const correct = updatedAttempt.questions.filter(
      (question, index) =>
        updatedAttempt.answers[index] === question.answer
    ).length

    const percentage = total > 0
      ? Math.round((correct / total) * 100)
      : 0

    const level =
      percentage >= 80
        ? 'Advanced'
        : percentage >= 50
          ? 'Intermediate'
          : 'Beginner'

    const result = {
      attemptId: updatedAttempt.attemptId,
      skill: updatedAttempt.skill,
      score: correct,
      total,
      percentage,
      level,
      completedAt,
      automatic
    }

    const historyEntry = {
      ...result,
      startedAt: updatedAttempt.startedAt,
      submittedAt: completedAt,
      answers: updatedAttempt.answers,
      questions: updatedAttempt.questions,
      marked: updatedAttempt.marked,
      timeTaken: Math.max(
        0,
        Math.min(
          TOTAL_TIME,
          Math.ceil((completedAt - updatedAttempt.startedAt) / 1000)
        )
      )
    }

    const activity = {
      id: updatedAttempt.attemptId || `assessment-${completedAt}`,
      title: 'Assessment completed',
      description: `${updatedAttempt.skill} assessment completed with ${percentage}% score`,
      icon: 'CheckCircle2',
      color: 'green',
      time: 'Just now',
      timestamp: completedAt,
      type: 'assessment',
      skill: updatedAttempt.skill,
      percentage
    }

    // Save the submitted attempt.
    saveAttempt(updatedAttempt)

    // Save the score used by the dashboard and skill gap analysis.
    const oldResults = getStoredArray(RESULTS_KEY)
    saveStoredArray(RESULTS_KEY, [...oldResults, result])

    // Keep a separate record of every completed attempt.
    const oldHistory = getStoredArray(HISTORY_KEY)
    saveStoredArray(HISTORY_KEY, [...oldHistory, historyEntry])

    // Add the completed assessment to dashboard activity.
    const oldActivities = getStoredArray(ACTIVITIES_KEY)
    saveStoredArray(ACTIVITIES_KEY, [activity, ...oldActivities])

    setShowConfirm(false)
    setRemaining((current) => current)
  }, [attempt, saveAttempt])

  // Restore timer and automatically submit when time ends.
  useEffect(() => {
    if (!attempt || attempt.submitted) return

    const updateTimer = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((attempt.endsAt - Date.now()) / 1000)
      )

      setRemaining(secondsLeft)

      if (secondsLeft <= 0) {
        submitAssessment(true)
      }
    }

    updateTimer()

    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [attempt, submitAssessment])

  // Warn the student if they switch browser tabs.
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden && attempt && !attempt.submitted) {
        setShowTabWarning(true)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener(
        'visibilitychange',
        handleVisibilityChange
      )
    }
  }, [attempt])

  const selectAnswer = useCallback((answer) => {
    if (!attempt || attempt.submitted || submittedRef.current) return

    const updatedAttempt = {
      ...attempt,
      answers: {
        ...attempt.answers,
        [attempt.currentQuestion]: answer
      }
    }

    saveAttempt(updatedAttempt)
  }, [attempt, saveAttempt])

  const goToNext = useCallback(() => {
    if (
      !attempt ||
      attempt.submitted ||
      attempt.currentQuestion >= attempt.questions.length - 1
    ) {
      return
    }

    saveAttempt({
      ...attempt,
      currentQuestion: attempt.currentQuestion + 1
    })
  }, [attempt, saveAttempt])

  const goToPrevious = useCallback(() => {
    if (!attempt || attempt.submitted || attempt.currentQuestion <= 0) return

    saveAttempt({
      ...attempt,
      currentQuestion: attempt.currentQuestion - 1
    })
  }, [attempt, saveAttempt])

  const goToQuestion = (index) => {
    if (
      !attempt ||
      attempt.submitted ||
      index < 0 ||
      index >= attempt.questions.length
    ) {
      return
    }

    saveAttempt({
      ...attempt,
      currentQuestion: index
    })
  }

  const toggleMarkForReview = () => {
    if (!attempt || attempt.submitted) return

    const current = attempt.currentQuestion
    const isMarked = attempt.marked.includes(current)

    const updatedMarked = isMarked
      ? attempt.marked.filter((index) => index !== current)
      : [...attempt.marked, current]

    saveAttempt({
      ...attempt,
      marked: updatedMarked
    })
  }

  // Keyboard shortcuts.
  useEffect(() => {
    if (!attempt || attempt.submitted) return

    const handleKeyDown = (event) => {
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return
      }

      const currentIndex = attempt.currentQuestion
      const currentQuestion = attempt.questions[currentIndex]

      if (!currentQuestion) return

      if (event.key >= '1' && event.key <= '4') {
        const option = currentQuestion.options[Number(event.key) - 1]
        if (option) selectAnswer(option)
      }

      if (['a', 'b', 'c', 'd'].includes(event.key.toLowerCase())) {
        const option =
          currentQuestion.options[event.key.toLowerCase().charCodeAt(0) - 97]

        if (option) selectAnswer(option)
      }

      if (event.key === 'ArrowRight' || event.key === 'Enter') {
        event.preventDefault()
        goToNext()
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goToPrevious()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [attempt, selectAnswer, goToNext, goToPrevious])

  const answeredCount = attempt
    ? Object.keys(attempt.answers || {}).length
    : 0

  const unansweredCount = attempt
    ? attempt.questions.length - answeredCount
    : 0

  const isMarked = attempt
    ? attempt.marked.includes(attempt.currentQuestion)
    : false

  const currentQuestion = attempt
    ? attempt.questions[attempt.currentQuestion]
    : null

  const correctCount = attempt?.submitted
    ? attempt.questions.filter(
        (question, index) =>
          attempt.answers[index] === question.answer
      ).length
    : 0

  const totalQuestions = attempt?.questions.length || 5

  const percentage = attempt?.submitted
    ? Math.round((correctCount / totalQuestions) * 100)
    : 0

  const wrongCount = totalQuestions - correctCount

  const level =
    percentage >= 80
      ? 'Advanced'
      : percentage >= 50
        ? 'Intermediate'
        : 'Beginner'

  const timeTaken = attempt?.startedAt
    ? Math.max(
        0,
        Math.min(
          TOTAL_TIME,
          Math.ceil(
            ((attempt.submittedAt || Date.now()) - attempt.startedAt) / 1000
          )
        )
      )
    : 0

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60

    return `${minutes}m ${secs}s`
  }

  // Initial skill selection screen.
  if (!attempt) {
    return (
      <div className="assessment-page">
        <div className="assessment-header">
          <button className="assessment-back-btn" onClick={onBack}>
            <ArrowLeft size={18} />
            Back to Dashboard
          </button>

          <div className="assessment-brand">
            <span className="assessment-brand-icon">
              <Award size={22} />
            </span>
            SkillBridge
          </div>
        </div>

        <motion.div
          className="assessment-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="assessment-eyebrow">
            <SparklesIcon />
            SKILL EVALUATION
          </span>

          <h1>Discover Your Skill Level</h1>

          <p>
            Choose a skill and take a short assessment to understand
            your current knowledge and identify areas for improvement.
          </p>

          <div className="assessment-info-row">
            <span><Clock3 size={16} /> 10 Minutes</span>
            <span><BookOpen size={16} /> 5 Questions</span>
            <span><Award size={16} /> Instant Results</span>
          </div>
        </motion.div>

        <div className="assessment-skill-grid">
          {skillOptions.map((skill, index) => {
            const Icon = skill.icon

            return (
              <motion.button
                key={skill.name}
                className={`assessment-skill-card ${skill.color}`}
                onClick={() => startAssessment(skill.name)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="assessment-skill-icon">
                  <Icon size={26} />
                </span>

                <h3>{skill.name}</h3>
                <p>{skill.description}</p>

                <span className="assessment-start-link">
                  Start Assessment <ArrowRight size={16} />
                </span>
              </motion.button>
            )
          })}
        </div>
      </div>
    )
  }

  // Result screen.
  if (attempt.submitted) {
    return (
      <div className="assessment-page assessment-result-page">
        {percentage >= 80 && <ConfettiBurst />}

        <div className="assessment-header">
          <button className="assessment-back-btn" onClick={onBack}>
            <ArrowLeft size={18} />
            Dashboard
          </button>

          <div className="assessment-brand">
            <span className="assessment-brand-icon">
              <Award size={22} />
            </span>
            SkillBridge
          </div>
        </div>

        <motion.div
          className="assessment-result-card"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="assessment-result-icon">
            {percentage >= 80 ? (
              <Trophy size={30} />
            ) : percentage >= 50 ? (
              <Award size={30} />
            ) : (
              <BookOpen size={30} />
            )}
          </div>

          <span className="assessment-eyebrow">ASSESSMENT COMPLETED</span>

          <h1>
            {percentage >= 80
              ? 'Excellent Work!'
              : percentage >= 50
                ? 'Good Effort!'
                : 'Keep Learning!'}
          </h1>

          <p className="assessment-result-subtitle">
            You have completed the {attempt.skill} assessment.
          </p>

          <ScoreRing percentage={percentage} />

          <div className="assessment-level">
            <span>Your Skill Level</span>
            <strong className={`level-${level.toLowerCase()}`}>
              {level}
            </strong>
          </div>

          <div className="assessment-result-stats">
            <div>
              <CheckCircle2 size={20} />
              <strong>{correctCount}</strong>
              <span>Correct</span>
            </div>

            <div>
              <X size={20} />
              <strong>{wrongCount}</strong>
              <span>Wrong / Unanswered</span>
            </div>

            <div>
              <Clock3 size={20} />
              <strong>{formatTime(timeTaken)}</strong>
              <span>Time Taken</span>
            </div>
          </div>

          {percentage < 50 && (
            <div className="assessment-suggestions">
              <h3><BookOpen size={18} /> Learning Suggestions</h3>
              <p>
                Revise the fundamentals of {attempt.skill}, practice
                beginner-level questions, and take the assessment again.
              </p>
            </div>
          )}

          <button
            className="assessment-review-btn"
            onClick={() => setShowReview(!showReview)}
          >
            {showReview ? 'Hide Answer Review' : 'Review Answers'}
          </button>

          <div className="assessment-result-actions">
            <button
              className="assessment-retake-btn"
              onClick={() => {
                localStorage.removeItem(STORAGE_KEY)
                setAttempt(null)
                setRemaining(TOTAL_TIME)
                setShowReview(false)
                setScoreAnimated(false)
                setShowConfirm(false)
                submittedRef.current = false
              }}
            >
              <RotateCcw size={17} />
              Retake Assessment
            </button>

            <button
              className="assessment-dashboard-btn"
              onClick={onBack}
            >
              <Home size={17} />
              Back to Dashboard
            </button>
          </div>
        </motion.div>

        <AnimatePresence>
          {showReview && (
            <motion.div
              className="assessment-review-list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
            >
              <h2>Answer Review</h2>

              {attempt.questions.map((question, index) => {
                const userAnswer = attempt.answers[index]
                const isCorrect = userAnswer === question.answer

                return (
                  <div
                    className="assessment-review-item"
                    key={index}
                  >
                    <div className="assessment-review-heading">
                      <strong>Question {index + 1}</strong>

                      <span className={isCorrect ? 'correct' : 'incorrect'}>
                        {isCorrect ? 'Correct' : 'Incorrect'}
                      </span>
                    </div>

                    <h3>{question.question}</h3>

                    <p>
                      Your answer:{' '}
                      <strong>{userAnswer || 'Not answered'}</strong>
                    </p>

                    <p>
                      Correct answer: <strong>{question.answer}</strong>
                    </p>

                    <div className="assessment-explanation">
                      <strong>Explanation:</strong> {question.explanation}
                    </div>
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  // Active assessment screen.
  return (
    <div className="assessment-page">
      <div className="assessment-header">
        <button className="assessment-back-btn" onClick={onBack}>
          <ArrowLeft size={18} />
          Dashboard
        </button>

        <div className="assessment-brand">
          <span className="assessment-brand-icon">
            <Award size={22} />
          </span>
          SkillBridge
        </div>

        <div className={`assessment-timer ${remaining <= 60 ? 'timer-warning' : ''}`}>
          <Clock3 size={18} />
          <CountDown seconds={remaining} />
        </div>
      </div>

      <div className="assessment-workspace">
        <div className="assessment-main">
          <div className="assessment-top-info">
            <div>
              <span className="assessment-eyebrow">{attempt.skill} ASSESSMENT</span>
              <h1>Test Your Knowledge</h1>
            </div>

            <span className="assessment-question-count">
              Question {attempt.currentQuestion + 1} of {totalQuestions}
            </span>
          </div>

          <div className="assessment-progress-track">
            <motion.div
              className="assessment-progress-fill"
              animate={{
                width: `${(answeredCount / totalQuestions) * 100}%`
              }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={attempt.currentQuestion}
              className="assessment-question-card"
              initial={{ opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -35 }}
              transition={{ duration: 0.22 }}
            >
              <div className="assessment-question-heading">
                <span>QUESTION {attempt.currentQuestion + 1}</span>

                <button
                  className={`assessment-mark-btn ${isMarked ? 'marked' : ''}`}
                  onClick={toggleMarkForReview}
                >
                  <Flag size={16} />
                  {isMarked ? 'Marked for Review' : 'Mark for Review'}
                </button>
              </div>

              <h2>{currentQuestion.question}</h2>

              <div className="assessment-options">
                {currentQuestion.options.map((option, index) => {
                  const selected =
                    attempt.answers[attempt.currentQuestion] === option

                  return (
                    <motion.button
                      key={option}
                      className={`assessment-option ${selected ? 'selected' : ''}`}
                      onClick={() => selectAnswer(option)}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="assessment-option-letter">
                        {String.fromCharCode(65 + index)}
                      </span>

                      <span className="assessment-option-text">
                        {option}
                      </span>

                      {selected && (
                        <span className="assessment-option-check">
                          <Check size={17} />
                        </span>
                      )}
                    </motion.button>
                  )
                })}
              </div>

              <div className="assessment-keyboard-hint">
                Tip: Use keys 1–4 or A–D to select an answer.
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="assessment-navigation">
            <button
              className="assessment-previous-btn"
              onClick={goToPrevious}
              disabled={attempt.currentQuestion === 0}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            {attempt.currentQuestion === totalQuestions - 1 ? (
              <button
                className="assessment-submit-btn"
                onClick={() => setShowConfirm(true)}
              >
                Submit Assessment <CheckCircle2 size={17} />
              </button>
            ) : (
              <button
                className="assessment-next-btn"
                onClick={goToNext}
              >
                Next Question <ChevronRight size={18} />
              </button>
            )}
          </div>
        </div>

        <aside className="assessment-sidebar">
          <div className="assessment-navigator-card">
            <h3>Question Navigator</h3>
            <p>Choose a question to navigate</p>

            <div className="assessment-question-grid">
              {attempt.questions.map((_, index) => {
                const answered = attempt.answers[index] !== undefined
                const marked = attempt.marked.includes(index)
                const current = attempt.currentQuestion === index

                return (
                  <button
                    key={index}
                    className={[
                      'assessment-question-dot',
                      answered ? 'answered' : '',
                      marked ? 'review' : '',
                      current ? 'current' : ''
                    ].join(' ')}
                    onClick={() => goToQuestion(index)}
                  >
                    {index + 1}
                  </button>
                )
              })}
            </div>

            <div className="assessment-legend">
              <span><i className="legend-answered" /> Answered</span>
              <span><i className="legend-unanswered" />Unanswered</span>
              <span><i className="legend-review" /> Review</span>
            </div>
          </div>

          <div className="assessment-summary-card">
            <h3>Assessment Summary</h3>

            <div>
              <span>Answered</span>
              <strong>{answeredCount}/{totalQuestions}</strong>
            </div>

            <div>
              <span>Unanswered</span>
              <strong>{unansweredCount}</strong>
            </div>

            <div>
              <span>Marked for Review</span>
              <strong>{attempt.marked.length}</strong>
            </div>
          </div>

          <div className="assessment-save-note">
            <CheckCircle2 size={17} />
            Your progress is saved automatically.
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {showConfirm && (
          <motion.div
            className="assessment-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="assessment-confirm-modal"
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <span className="assessment-modal-icon">
                <AlertCircle size={26} />
              </span>

              <h2>Submit Assessment?</h2>

              <p>
                You have answered {answeredCount} out of {totalQuestions} questions.
              </p>

              {unansweredCount > 0 && (
                <div className="assessment-unanswered-warning">
                  <AlertCircle size={17} />
                  {unansweredCount} question(s) are still unanswered.
                </div>
              )}

              <p>Are you sure you want to submit your assessment?</p>

              <div className="assessment-modal-actions">
                <button
                  className="assessment-cancel-btn"
                  onClick={() => setShowConfirm(false)}
                >
                  Continue Test
                </button>

                <button
                  className="assessment-confirm-btn"
                  onClick={() => submitAssessment(false)}
                >
                  Yes, Submit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showTabWarning && (
          <motion.div
            className="assessment-tab-warning"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
          >
            <AlertCircle size={18} />
            <span>
              You switched tabs. Please stay focused on your assessment.
            </span>

            <button onClick={() => setShowTabWarning(false)}>
              <X size={17} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function SparklesIcon() {
  return <Award size={16} />
}
