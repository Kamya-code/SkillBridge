
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from './supabase'
import Auth from './Auth'
import StudentDashboard from './StudentDashboard'
import './App.css'

const features = [
  {
    icon: '◎',
    title: 'Skill Assessment',
    description:
      'Test your knowledge through skill-based assessments and interactive quizzes.',
    detail:
      'Evaluate your technical and professional skills with structured assessments and discover where you stand.',
    link: '#assessment',
  },
  {
    icon: '⌁',
    title: 'Skill Gap Analysis',
    description:
      'Identify your weak areas and discover personalized learning recommendations.',
    detail:
      'Understand the difference between your current skills and industry requirements with a personalized growth roadmap.',
    link: '#skill-gap',
    progress: true,
  },
  {
    icon: '↗',
    title: 'Career Opportunities',
    description:
      'Explore internships and job opportunities that match your skills.',
    detail:
      'Discover relevant internships and job openings, connect with companies and take your next career step.',
    link: '#opportunities',
  },
  {
    icon: '✧',
    title: 'AI Career Guidance',
    description:
      'Get smart guidance to plan your learning and career journey.',
    detail:
      'Get AI-powered suggestions for skills to learn, career paths to explore and ways to improve your profile.',
    link: '#ai-guidance',
    ai: true,
  },
]

const journeySteps = [
  {
    number: '01',
    icon: '◈',
    title: 'Build Your Profile',
    description:
      'Create your student profile, add your academic details, technical skills and interests.',
    label: 'START HERE',
  },
  {
    number: '02',
    icon: '◎',
    title: 'Assess Your Skills',
    description:
      'Take skill-based assessments to evaluate your current knowledge and understand your strengths.',
    label: 'KNOW YOURSELF',
  },
  {
    number: '03',
    icon: '⌁',
    title: 'Identify Skill Gaps',
    description:
      'Compare your existing skills with industry requirements and discover areas that need improvement.',
    label: 'ANALYZE & IMPROVE',
  },
  {
    number: '04',
    icon: '↗',
    title: 'Explore Opportunities',
    description:
      'Find relevant internships, job openings and learning opportunities based on your skills.',
    label: 'TAKE ACTION',
  },
  {
    number: '05',
    icon: '✦',
    title: 'Achieve Your Goals',
    description:
      'Track your progress, improve your industry readiness and move confidently towards your career goals.',
    label: 'YOUR FUTURE',
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
}

function App() {
  const [currentPage, setCurrentPage] = useState("home")
  const [authenticatedUser, setAuthenticatedUser] = useState(null)

  useEffect(() => {
    let mounted = true

    const restoreSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (error) {
        console.error("Supabase session error:", error.message)
        return
      }
      if (mounted && data.session?.user) {
        setAuthenticatedUser(data.session.user)
        setCurrentPage("dashboard")
      }
    }

    restoreSession()

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return
        setAuthenticatedUser(session?.user ?? null)
        setCurrentPage(session?.user ? "dashboard" : "home")
      }
    )

    return () => {
      mounted = false
      authListener.subscription.unsubscribe()
    }
  }, [])

  // Open Student Dashboard
  if (currentPage === 'dashboard') {
    return (
      <StudentDashboard
        onBack={() => setCurrentPage('home')}
      />
    )
  }

  // Open Login or Register
  if (currentPage === 'login' || currentPage === 'register') {
    return (
      <Auth
        key={currentPage}
        initialMode={currentPage}
        onBack={() => setCurrentPage('home')}
        onSuccess={() => setCurrentPage('dashboard')}
      />
    )
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon">S</span>
          SkillBridge
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#journey">Journey</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button
            className="login-btn"
            onClick={() => setCurrentPage('login')}
          >
            Login
          </button>

          <button
            className="signup-btn"
            onClick={() => setCurrentPage('register')}
          >
            Get Started
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">ACADEMIA MEETS INDUSTRY</span>

            <h1>
              Bridge the gap between
              <span> Skills & Opportunities.</span>
            </h1>

            <p>
              Connect your academic learning with industry demands.
              Discover your skill gaps, improve your abilities and find
              opportunities to build your future.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => setCurrentPage('register')}
              >
                Explore Opportunities →
              </button>

              <button
                className="secondary-btn"
                onClick={() => {
                  document.getElementById('about')?.scrollIntoView({
                    behavior: 'smooth',
                  })
                }}
              >
                Learn More
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <h3>Skills</h3>
                <p>Build your profile</p>
              </div>

              <div>
                <h3>Growth</h3>
                <p>Track your progress</p>
              </div>

              <div>
                <h3>Careers</h3>
                <p>Find opportunities</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>✦</span>
                <span>YOUR CAREER JOURNEY</span>
              </div>

              <div className="visual-circle">SB</div>

              <h2>Your Future Starts Here</h2>
              <p>Learn. Assess. Improve. Achieve.</p>

              <div className="progress-item">
                <div>
                  <span>Technical Skills</span>
                  <b>85%</b>
                </div>

                <div className="progress-bar">
                  <span style={{ width: '85%' }}></span>
                </div>
              </div>

              <div className="progress-item">
                <div>
                  <span>Industry Readiness</span>
                  <b>70%</b>
                </div>

                <div className="progress-bar">
                  <span style={{ width: '70%' }}></span>
                </div>
              </div>

              <div className="visual-footer">
                <span>✦ Personalized Growth</span>
                <span>↗</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features" id="features">
          <div className="section-heading">
            <span className="tag">WHAT WE OFFER</span>
            <h2>Everything you need to move forward</h2>
            <p>
              One platform to connect learning, skills and career
              opportunities.
            </p>
          </div>

          <motion.div
            className="feature-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {features.map((feature) => (
              <motion.article
                className="feature-card"
                key={feature.title}
                variants={cardVariants}
                whileHover={{
                  y: -7,
                  rotateX: 2,
                  rotateY: -2,
                  transition: { duration: 0.25 },
                }}
              >
                <div className="feature-card-inner">
                  <div className="feature-front">
                    <div className="feature-card-top">
                      <motion.div
                        className="feature-icon"
                        whileHover={{
                          rotate: 12,
                          scale: 1.12,
                        }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        {feature.icon}
                      </motion.div>

                      {feature.ai && (
                        <span className="ai-badge">✦ AI POWERED</span>
                      )}
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>

                    {feature.progress && (
                      <div className="mini-progress">
                        <div className="mini-progress-label">
                          <span>Skill readiness</span>
                          <b>75%</b>
                        </div>

                        <div className="progress-bar">
                          <span style={{ width: '75%' }}></span>
                        </div>
                      </div>
                    )}

                    <a className="learn-more" href={feature.link}>
                      Learn more →
                    </a>

                    <span className="flip-hint">
                      Hover to explore ↗
                    </span>
                  </div>

                  <div className="feature-back">
                    <div className="feature-icon">
                      {feature.icon}
                    </div>

                    <h3>{feature.title}</h3>
                    <p>{feature.detail}</p>

                    <a href={feature.link} className="try-btn">
                      Try now →
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* Animated Career Journey */}
        <section className="journey" id="journey">
          <div className="section-heading journey-heading">
            <span className="tag">YOUR PATH TO SUCCESS</span>

            <h2>
              Your Career <span>Journey</span>
            </h2>

            <p>
              Every big achievement starts with a small step.
              Follow your personalized path from learning new skills
              to becoming industry-ready.
            </p>
          </div>

          <div className="journey-timeline">
            <motion.div
              className="journey-line"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 2.2,
                ease: 'easeInOut',
              }}
            />

            {journeySteps.map((step, index) => (
              <motion.div
                className={`journey-item ${
                  index % 2 === 0 ? 'journey-left' : 'journey-right'
                }`}
                key={step.number}
                initial={{
                  opacity: 0,
                  x: index % 2 === 0 ? -55 : 55,
                  y: 25,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: 0.7,
                  delay: 0.12,
                  ease: 'easeOut',
                }}
              >
                <motion.div
                  className="journey-dot"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 180,
                    damping: 12,
                    delay: 0.25,
                  }}
                >
                  {step.number}
                </motion.div>

                <motion.article
                  className="journey-card"
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.25 },
                  }}
                >
                  <div className="journey-card-top">
                    <motion.div
                      className="journey-icon"
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: index * 0.25,
                      }}
                    >
                      {step.icon}
                    </motion.div>

                    <span className="journey-label">
                      {step.label}
                    </span>
                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <div className="journey-card-footer">
                    <span>STEP {step.number}</span>
                    <span>✦</span>
                  </div>
                </motion.article>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="journey-end"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="journey-end-icon">✦</div>
            <h3>Your Future Starts Today!</h3>
            <p>
              Learn continuously. Grow confidently. Achieve more.
            </p>
          </motion.div>
        </section>

        {/* About Section */}
        <section className="about" id="about">
          <span className="tag">OUR PURPOSE</span>
          <h2>
            Turning academic potential into industry readiness.
          </h2>
          <p>
            SkillBridge brings students, academic institutions and
            companies closer together to create meaningful learning
            and career pathways.
          </p>
        </section>

        {/* Footer */}
        <footer>
          <a href="#home" className="brand">
            <span className="brand-icon">S</span>
            SkillBridge
          </a>

          <p>Connecting skills with opportunities.</p>

          <span>© 2026 SkillBridge. All rights reserved.</span>
        </footer>
      </main>
    </div>
  )
}

export default App
