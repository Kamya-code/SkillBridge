import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from './supabase'
import {
  Home,
  Code2,
  ClipboardCheck,
  BriefcaseBusiness,
  Sparkles,
  UserRound,
  Bell,
  ArrowLeft,
  ArrowRight,
  Target,
  Award,
  FileText,
  CheckCircle2,
  Clock3,
  CalendarDays,
  LogOut
} from 'lucide-react'

import StudentProfile from './StudentProfile'
import SkillAssessment from './SkillAssessment'
import AICareerAssistant from './AICareerAssistant'
import './StudentDashboard.css'

const skillDefaults = [
  { name: 'C++', level: 85, color: '#269EDB' },
  { name: 'Python', level: 70, color: '#14B8A6' },
  { name: 'SQL', level: 65, color: '#1685C0' },
  { name: 'Web Development', level: 55, color: '#0D9488' }
]

const opportunities = [
  {
    company: 'Google',
    role: 'Software Engineering Intern',
    type: 'Internship',
    location: 'Bangalore / Remote',
    skills: 'C++, DSA, Problem Solving',
    logo: 'G',
    color: '#4285F4'
  },
  {
    company: 'Microsoft',
    role: 'AI / ML Intern',
    type: 'Internship',
    location: 'Hyderabad',
    skills: 'Python, Machine Learning',
    logo: 'M',
    color: '#00A4EF'
  },
  {
    company: 'Amazon',
    role: 'Web Development Intern',
    type: 'Internship',
    location: 'Remote',
    skills: 'React, JavaScript, CSS',
    logo: 'a',
    color: '#F59B28'
  }
]

const activities = [
  {
    title: 'Python skill updated',
    description: 'Your Python proficiency is now 70%.',
    time: 'Today',
    icon: Code2,
    color: 'teal'
  },
  {
    title: 'Assessment completed',
    description: 'You completed a skill assessment.',
    time: 'Yesterday',
    icon: CheckCircle2,
    color: 'green'
  },
  {
    title: 'New achievement unlocked',
    description: 'You are making progress on your career goals.',
    time: '2 days ago',
    icon: Award,
    color: 'orange'
  },
  {
    title: 'Profile started',
    description: 'Your SkillBridge profile is taking shape.',
    time: '3 days ago',
    icon: FileText,
    color: 'blue'
  }
]

const menuItems = [
  { name: 'Overview', icon: Home, target: 'Overview' },
  { name: 'My Profile', icon: UserRound, target: 'My Profile' },
  { name: 'My Skills', icon: Code2, target: 'My Skills' },
  { name: 'Skill Gap Analysis', icon: Target, target: 'Skill Gap Analysis' },
  { name: 'Assessments', icon: ClipboardCheck, target: 'Assessments' },
  { name: 'Opportunities', icon: BriefcaseBusiness, target: 'Opportunities' },
  { name: 'AI Career Assistant', icon: Sparkles, target: 'AI Career Assistant' }
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' }
  }
}

function CountUp({ value, suffix = '' }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1400
    const steps = 45
    const increment = value / steps

    const timer = setInterval(() => {
      start += increment

      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value])

  return <>{count}{suffix}</>
}

function ProfileProgress({ onComplete, percentage }) {
  const radius = 48
  const circumference = 2 * Math.PI * radius

  return (
    <motion.section
      className="profile-progress-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <div className="profile-card-heading">
        <div>
          <span className="section-eyebrow">YOUR PROFILE</span>
          <h2>Profile Completion</h2>
        </div>
        <span className="profile-status">
          {percentage >= 80 ? "Excellent progress" : percentage >= 50 ? "Good progress" : "Getting started"}
        </span>
      </div>
      <div className="profile-progress-content">
        <div className="progress-ring">
          <svg viewBox="0 0 120 120">
            <circle className="progress-ring-bg" cx="60" cy="60" r={radius} />
            <motion.circle
              className="progress-ring-fill"
              cx="60"
              cy="60"
              r={radius}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{
                strokeDashoffset: circumference - (percentage / 100) * circumference
              }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: circumference,
                transform: "rotate(-90deg)",
                transformOrigin: "60px 60px"
              }}
            />
          </svg>
          <div className="progress-ring-label">
            <strong><CountUp value={percentage} suffix="%" /></strong>
            <span>Complete</span>
          </div>
        </div>
        <div className="profile-progress-info">
          <h3>{percentage === 100 ? "Your profile is complete!" : "Keep building your profile"}</h3>
          <p>
            {percentage === 100
              ? "Your profile details are complete and ready to showcase."
              : "Add the missing details to make your profile stand out to recruiters."}
          </p>
          <div className="profile-checklist">
            <div className="profile-check-item completed">
              <CheckCircle2 size={16} />
              <span>Basic information</span>
            </div>
            <div className="profile-check-item completed">
              <CheckCircle2 size={16} />
              <span>Skills added</span>
            </div>
            <div className="profile-check-item pending">
              <Clock3 size={16} />
              <span>Add projects and experience</span>
            </div>
          </div>
        </div>
      </div>
      <motion.button
        className="complete-profile-btn"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={onComplete}
      >
        Complete Profile <ArrowRight size={15} />
      </motion.button>
    </motion.section>
  )
}

function RecentActivity() {
  return (
    <motion.section
      className="recent-activity-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <div className="activity-heading">
        <div>
          <span className="section-eyebrow">YOUR LATEST UPDATES</span>
          <h2>Recent Activity</h2>
        </div>

        <CalendarDays size={20} />
      </div>

      <div className="activity-list">
        {activities.map((activity, index) => {
          const Icon = activity.icon

          return (
            <motion.div
              className="activity-item"
              key={activity.title}
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.4 }}
            >
              <div className={`activity-icon ${activity.color}`}>
                <Icon size={17} />
              </div>

              <div className="activity-details">
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </div>

              <span className="activity-time">{activity.time}</span>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}

function StudentDashboard({ onBack }) {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error("Logout failed:", error.message)
      alert("Unable to logout. Please try again.")
    }
  }

  const [activeTab, setActiveTab] = useState('Overview')
  const [selectedRole, setSelectedRole] = useState('Software Developer')
  const [showProfile, setShowProfile] = useState(false)
  const [showAssessment, setShowAssessment] = useState(false)
  const [selectedOpportunity, setSelectedOpportunity] = useState(null)
  const [assessmentResults, setAssessmentResults] = useState([])
  const [profileSkills, setProfileSkills] = useState([])
  const [savedOpportunities, setSavedOpportunities] = useState([])

  const [profileSkillsCount, setProfileSkillsCount] = useState(0)
  const [profileCompletion, setProfileCompletion] = useState(0)

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("skillbridgeSavedOpportunities") || "[]"
      )
      setSavedOpportunities(Array.isArray(saved) ? saved : [])
    } catch (error) {
      console.error("Could not load saved opportunities:", error)
    }
  }, [])

  useEffect(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem("skillbridgeStudentProfile") || "{}"
      )
      const savedSkills = Array.isArray(savedProfile.skills)
        ? savedProfile.skills
        : []
      const validSkills = savedSkills.filter(
        (skill) => typeof skill === "string" && skill.trim()
      )
      setProfileSkills(validSkills)
      setProfileSkillsCount(new Set(validSkills.map((skill) => skill.trim().toLowerCase())).size)
      const fields = [
        savedProfile.name,
        savedProfile.email,
        savedProfile.college,
        savedProfile.course,
        savedProfile.branch,
        savedProfile.year,
        savedProfile.bio,
        validSkills.length > 0,
        savedProfile.photo
      ]
      const completed = fields.filter((field) =>
        typeof field === "boolean" ? field : Boolean(String(field || "").trim())
      ).length
      setProfileCompletion(Math.round((completed / fields.length) * 100))
    } catch (error) {
      console.error("Could not read profile details:", error)
      setProfileSkillsCount(0)
      setProfileCompletion(0)
    }
  }, [showProfile])


  // Load saved assessment results when the dashboard opens or assessment closes.
  useEffect(() => {
    try {
      const savedResults = JSON.parse(
        localStorage.getItem('skillbridgeSkillScores') || '[]'
      )

      setAssessmentResults(
        Array.isArray(savedResults) ? savedResults : []
      )
    } catch (error) {
      console.error('Could not read assessment results:', error)
      setAssessmentResults([])
    }
  }, [showAssessment])

  const openProfile = () => {
    setShowProfile(true)
  }

  const openAssessment = () => {
    setActiveTab('Assessments')
    setShowAssessment(true)
  }

  const handleNavigation = (item) => {
    if (item.name === 'My Profile') {
      openProfile()
      return
    }

    if (item.name === 'Assessments') {
      openAssessment()
      return
    }
    if (item.name === 'AI Career Assistant') {
      setActiveTab('AI Career Assistant')
      return
    }
    setActiveTab(item.name)

    document.getElementById(item.target)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }

  // Normalize skill names for consistent score matching.
  const normalizeSkillName = (name) => {
    const key = String(name || "").trim().toLowerCase()
    const aliases = {
      "c++": "C++",
      python: "Python",
      sql: "SQL",
      "web development": "Web Development",
      "web dev": "Web Development"
    }
    return aliases[key] || null
  }

  // Keep only the latest valid result for each assessed skill.
  const latestResultsBySkill = assessmentResults.reduce((latest, result) => {
    const key = normalizeSkillName(result.skill)
    const percentage = Number(result.percentage)

    if (!key || !Number.isFinite(percentage)) return latest

    const completedAt = Number(result.completedAt) || 0
    const previous = latest[key]

    if (!previous || completedAt >= (Number(previous.completedAt) || 0)) {
      latest[key] = result
    }

    return latest
  }, {})

  const latestResults = Object.values(latestResultsBySkill)

  const getLatestSkillScore = (skillName) => {
    const result = latestResultsBySkill[skillName]
    if (!result) return null
    return Math.max(0, Math.min(100, Number(result.percentage)))
  }

  const dashboardSkills = skillDefaults.map((skill) => {
    const score = getLatestSkillScore(skill.name)
    return { ...skill, level: score, assessed: score !== null }
  })

  const roleTargets = {
    "Software Developer": {
      "C++": 90, Python: 80, SQL: 75, "Web Development": 70
    },
    "AI/ML Engineer": {
      "C++": 70, Python: 95, SQL: 75, "Web Development": 50
    },
    "Data Analyst": {
      "C++": 40, Python: 85, SQL: 95, "Web Development": 40
    },
    "Web Developer": {
      "C++": 40, Python: 75, SQL: 55, "Web Development": 95
    }
  }

  const gapTargets = roleTargets[selectedRole] || roleTargets["Software Developer"]

  const analyzeSkillGap = () => skillDefaults.map((skill) => {
    const assessedScore = getLatestSkillScore(skill.name)
    const target = gapTargets[skill.name]

    return {
      name: skill.name,
      current: assessedScore,
      target,
      assessed: assessedScore !== null,
      gap: assessedScore !== null ? Math.max(0, target - assessedScore) : null
    }
  })

  const gapSkills = analyzeSkillGap()
  const roadmapSkills = gapSkills
    .filter((skill) => skill.assessed && skill.gap > 0)
    .sort((a, b) => b.gap - a.gap)

  // Average latest scores only; unassessed skills are excluded.
  const overallSkillMatch = latestResults.length
    ? Math.round(latestResults.reduce(
        (total, result) => total + Number(result.percentage), 0
      ) / latestResults.length)
    : 0
  const biggestSkillGap = roadmapSkills[0] || null

  const statCards = [
    {
      label: 'Skills Added',
      value: profileSkillsCount,
      icon: Code2,
      iconClass: 'blue',
      note: 'Skills in your profile'
    },
    {
      label: 'Assessments Completed',
      value: assessmentResults.length,
      icon: ClipboardCheck,
      iconClass: 'teal',
      note: assessmentResults.length
        ? 'Your completed assessments'
        : 'Start your first assessment'
    },
    {
      label: 'Profile Completion',
      value: profileCompletion,
      suffix: '%',
      icon: UserRound,
      iconClass: 'green',
      note: profileCompletion === 100 ? 'Profile complete' : 'Complete your profile details'
    },
    {
      label: 'Opportunities',
      value: 24,
      icon: BriefcaseBusiness,
      iconClass: 'orange',
      note: 'Matching your interests'
    }
  ]

  const getOpportunityId = (job) =>
    `${job.company}-${job.role}`

  const isOpportunitySaved = (job) =>
    savedOpportunities.some(
      (item) => getOpportunityId(item) === getOpportunityId(job)
    )

  const toggleSavedOpportunity = (job) => {
    setSavedOpportunities((current) => {
      const exists = current.some(
        (item) => getOpportunityId(item) === getOpportunityId(job)
      )
      const updated = exists
        ? current.filter(
            (item) => getOpportunityId(item) !== getOpportunityId(job)
          )
        : [...current, job]

      localStorage.setItem(
        "skillbridgeSavedOpportunities",
        JSON.stringify(updated)
      )
      return updated
    })
  }

  const handleApplyNow = (job) => {
    const applicationUrl =
      job.applyUrl || job.applicationUrl || job.url

    if (applicationUrl) {
      window.open(applicationUrl, "_blank", "noopener,noreferrer")
    } else {
      alert("Application link is not available for this opportunity yet.")
    }
  }

  const getOpportunitySkillMatch = (job) => {
    const requiredSkills = Array.isArray(job.skills)
      ? job.skills
      : String(job.skills || "").split(",").map((skill) => skill.trim()).filter(Boolean)

    const expandSkill = (skill) => {
      const normalized = skill.toLowerCase().replace(/[\\s._-]/g, "")
      if (normalized === "html/css" || normalized === "htmlcss") return ["html", "css"]
      return [normalized]
    }

    const studentSkillSet = new Set(profileSkills.flatMap(expandSkill))
    const matched = requiredSkills.filter((skill) =>
      expandSkill(skill).some((item) => studentSkillSet.has(item))
    )
    const missing = requiredSkills.filter((skill) => !matched.includes(skill))
    const percentage = requiredSkills.length
      ? Math.round((matched.length / requiredSkills.length) * 100)
      : 0

    return { requiredSkills, matched, missing, percentage }
  }

  if (showProfile) {
    return (
      <StudentProfile
        onBack={() => setShowProfile(false)}
      />
    )
  }

  if (showAssessment) {
    return (
      <SkillAssessment
        onBack={() => setShowAssessment(false)}
      />
    )
  }

  return (
    <div className="dashboard">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <span>Skill</span>Bridge<span className="logo-dot">.</span>
        </div>

        <p className="sidebar-label">MENU</p>

        <nav className="dashboard-nav">
          {menuItems.map((item) => {
            const Icon = item.icon

            return (
              <button
                key={item.name}
                className={activeTab === item.name ? 'nav-item active' : 'nav-item'}
                onClick={() => handleNavigation(item)}
              >
                {activeTab === item.name && (
                  <motion.div
                    className="nav-active-pill"
                    layoutId="activeSidebarPill"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30
                    }}
                  />
                )}

                <Icon size={18} strokeWidth={2} />
                <span className="nav-text">{item.name}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Sparkles size={23} />
            <h4>Need career guidance?</h4>
            <p>Let AI help you find your next opportunity.</p>
            <button onClick={() => handleNavigation(menuItems[6])}>
              Explore AI <ArrowRight size={14} />
            </button>
          </div>

          <button className="back-home" onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>
          <button className="back-home" onClick={onBack}>
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">

        {/* TOP BAR */}
        <header className="dashboard-topbar">
          <div>
            <p className="dashboard-date">STUDENT PORTAL / 2026</p>
            <h2>My Dashboard</h2>
          </div>

          <div className="dashboard-user">
            <button className="notification-icon" aria-label="Notifications">
              <Bell size={19} />
              <span className="notification-dot" />
            </button>

            <button
              className="user-avatar"
              onClick={openProfile}
              aria-label="Open My Profile"
              title="Open My Profile"
            >
              S
            </button>

            <div>
              <h4>Student</h4>
              <p>Student Account</p>
            </div>
          </div>
        </header>

        {activeTab === 'AI Career Assistant' ? (
          <AICareerAssistant selectedRole={selectedRole} assessmentResults={assessmentResults} />
        ) : (
          <>
        {/* WELCOME BANNER */}
        <motion.section
          className="welcome-banner"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
        >
          <div className="welcome-content">
            <span className="welcome-tag">YOUR CAREER JOURNEY</span>

            <h1>
              Welcome back, Student!
              <motion.span
                className="wave-hand"
                animate={{ rotate: [0, 18, -10, 18, 0] }}
                transition={{
                  duration: 1.1,
                  delay: 0.6,
                  ease: 'easeInOut'
                }}
              >
                👋
              </motion.span>
            </h1>

            <p>
              Every skill you learn brings you one step closer
              to your dream career.
            </p>

            <motion.button
              onClick={openAssessment}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Continue Learning <ArrowRight size={16} />
            </motion.button>
          </div>

          <motion.div
            className="welcome-decoration"
            animate={{ y: [0, -14, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✦
          </motion.div>
        </motion.section>

        {/* STATS */}
        <motion.section
          className="dashboard-stats"
          id="Overview"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {statCards.map((stat) => {
            const Icon = stat.icon

            return (
              <motion.div
                className="stat-card"
                key={stat.label}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.22 } }}
              >
                <motion.span
                  className={`stat-icon ${stat.iconClass}`}
                  whileHover={{ scale: 1.12, rotate: 5 }}
                >
                  <Icon size={20} />
                </motion.span>

                <p>{stat.label}</p>

                <h2>
                  <CountUp value={stat.value} suffix={stat.suffix || ''} />
                </h2>

                <small>{stat.note}</small>
              </motion.div>
            )
          })}
        </motion.section>

        {/* PROFILE AND RECENT ACTIVITY */}
        <div className="dashboard-overview-grid">
          <ProfileProgress onComplete={openProfile} percentage={profileCompletion} />
          <RecentActivity />
        </div>

        {/* SKILLS */}
        <motion.section
          className="dashboard-section"
          id="My Skills"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">YOUR DEVELOPMENT</p>
              <h2>My Skills</h2>
            </div>

            <button onClick={() => handleNavigation(menuItems[2])}>
              View All <ArrowRight size={15} />
            </button>
          </div>

          <div className="skills-card">
            {dashboardSkills.map((skill, index) => (
              <motion.div
                className="skill-row"
                key={skill.name}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5 }}
              >
                <div className="skill-info">
                  <span>{skill.name}</span>
                  <strong>{skill.assessed ? `${skill.level}%` : "Not assessed"}</strong>
                </div>

                <div className="skill-track">
                  <motion.div
                    className="skill-fill"
                    style={{ background: skill.color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.assessed ? skill.level : 0}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1.2,
                      delay: 0.2 + index * 0.12,
                      ease: 'easeOut'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>


        {/* SKILL GAP ANALYSIS */}
        <motion.section
          className="dashboard-section gap-analysis-section"
          id="Skill Gap Analysis"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">KNOW YOUR NEXT STEP</p>
              <h2>Skill Gap Analysis</h2>
              <p className="gap-subtitle">
                Compare your current skills with industry expectations.
              </p>
            </div>
            <span className="gap-status"><CheckCircle2 size={15} /> Analysis Ready</span>
          </div>

          <div className="gap-overview-grid">
            <div className="gap-score-card">
              <span className="gap-card-label">OVERALL SKILL MATCH</span>
              <div className="gap-score-number">{overallSkillMatch}<span>%</span></div>
              <div className="gap-score-track">
                <div style={{ width: `${overallSkillMatch}%` }} />
              </div>
              <p>
                {latestResults.length
                  ? `Based on ${latestResults.length} assessed skill${latestResults.length === 1 ? "" : "s"} across ${assessmentResults.length} completed assessment${assessmentResults.length === 1 ? "" : "s"}.`
                  : "Complete a skill assessment to see your actual skill match."}
              </p>
              <span className="gap-score-tag">
                {latestResults.length
                  ? overallSkillMatch >= 80
                    ? 'Strong Progress'
                    : overallSkillMatch >= 50
                      ? 'Good Progress'
                      : 'Needs Improvement'
                  : 'Assessment Needed'}
              </span>
            </div>

            <div className="gap-insight-card">
              <div className="gap-insight-icon"><Target size={22} /></div>
              <div>
                <span className="gap-card-label">YOUR BIGGEST OPPORTUNITY</span>
                <h3>
                  {biggestSkillGap ? biggestSkillGap.name : 'Assessment needed'}
                </h3>
                <p>
                  {biggestSkillGap
                    ? `Your current score is ${biggestSkillGap.current}%. You have ${biggestSkillGap.gap} points to go to reach the target.`
                    : 'Complete a skill assessment to identify your biggest opportunity.'}
                </p>
              </div>
            </div>
          </div>

          <div className="gap-comparison-card">
            <div className="gap-card-heading">
              <div>
                <span className="section-eyebrow">SKILL COMPARISON</span>
                <label htmlFor="target-role" className="gap-role-label">
                  Select your target career role
                </label>

                <select
                  id="target-role"
                  value={selectedRole}
                  onChange={(event) => setSelectedRole(event.target.value)}
                  className="gap-role-select"
                >
                  <option value="Software Developer">Software Developer</option>
                  <option value="AI/ML Engineer">AI/ML Engineer</option>
                  <option value="Data Analyst">Data Analyst</option>
                  <option value="Web Developer">Web Developer</option>
                </select>

                <h3>Your Skills vs {selectedRole} Requirements</h3>
              </div>
              <span className="gap-legend">
                <i className="gap-legend-current" /> Your level
                <i className="gap-legend-target" /> Industry target
              </span>
            </div>

            {gapSkills.map((skill, index) => (
              <div className="gap-skill-row" key={skill.name}>
                <div className="gap-skill-top">
                  <strong>{skill.name}</strong>
                  {skill.assessed ? (
                    <span>{skill.current}% <small>/ {skill.target}% target</small></span>
                  ) : (
                    <span>Not assessed yet</span>
                  )}
                </div>

                <div className="gap-bar-track">
                  {skill.assessed && (
                    <>
                      <motion.div
                        className="gap-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: skill.current === 0 ? '1%' : skill.current + '%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.12 }}
                      />
                      <span
                        className="gap-target-marker"
                        style={{ left: skill.target + '%' }}
                        title={`Industry target: ${skill.target}%`}
                        aria-label={`Industry target: ${skill.target}%`}
                      />
                    </>
                  )}
                </div>

                {skill.assessed ? (
                  <p className="gap-difference">
                    {skill.gap === 0 ? 'Target achieved' : `${skill.gap} points to go`}
                  </p>
                ) : (
                  <button className="gap-assessment-btn" onClick={openAssessment}>Take assessment</button>
                )}
              </div>
            ))}
          </div>

          <div className="gap-roadmap-card">
            <div className="gap-card-heading">
              <div>
                <span className="section-eyebrow">PERSONALIZED LEARNING PATH</span>
                <h3>Your Recommended Roadmap</h3>
              </div>
              <Sparkles size={23} />
            </div>

            <div className="gap-roadmap-grid">
              {roadmapSkills.length > 0 ? (
                roadmapSkills.map((skill, index) => (
                  <div className="gap-roadmap-item" key={skill.name}>
                    <span className="gap-step">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <h4>Improve {skill.name}</h4>
                      <p>
                        Current level: {skill.current}%.{" "}
                        Target: {skill.target}%.{" "}
                        {skill.gap} points to go.
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="gap-roadmap-item">
                  <div>
                    <h4>No identified skill gaps yet</h4>
                    <p>
                      Complete your skill assessments to generate
                      a personalized learning roadmap.
                    </p>
                    <button onClick={openAssessment}>Take assessment</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {/* ASSESSMENT */}
        <motion.section
          className="assessment-banner"
          id="Assessments"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <span className="section-eyebrow">TEST YOUR KNOWLEDGE</span>
            <h2>Ready to assess your skills?</h2>

            <p>
              Take skill assessments to understand your strengths
              and discover areas where you can improve.
            </p>

            <motion.button
              onClick={openAssessment}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Start Assessment <ArrowRight size={15} />
            </motion.button>
          </div>

          <motion.div
            className="assessment-art"
            animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Target size={70} strokeWidth={1.4} />
          </motion.div>
        </motion.section>

        {/* OPPORTUNITIES */}
        <motion.section
          className="dashboard-section"
          id="Opportunities"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
        >
          <div className="section-heading">
            <div>
              <p className="section-eyebrow">EXPLORE YOUR FUTURE</p>
              <h2>Recommended Opportunities</h2>
            </div>

            <button onClick={() => handleNavigation(menuItems[5])}>
              Explore All <ArrowRight size={15} />
            </button>
          </div>

          <div className="opportunity-list">
            {opportunities.map((job, index) => (
              <motion.div
                className="opportunity-card"
                key={job.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -4 }}
              >
                <div className="company-logo" style={{ color: job.color }}>
                  {job.logo}
                </div>

                <div className="job-details">
                  <span className="job-type">{job.type}</span>
                  <h3>{job.role}</h3>
                  <p>{job.company} · {job.location}</p>
                  <small>{job.skills}</small>
                </div>

                <button
                  className="job-apply"
                  onClick={() => setSelectedOpportunity(job)}
                >
                  View Details <ArrowRight size={14} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* AI ASSISTANT */}
        <motion.section
          className="ai-assistant"
          id="AI Career Assistant"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <div className="ai-icon">
            <Sparkles size={25} />
          </div>

          <div>
            <span className="section-eyebrow">YOUR PERSONAL AI GUIDE</span>
            <h2>Meet your AI Career Assistant</h2>
            <p>
              Get career guidance, identify skill gaps and discover
              the right learning path for your goals.
            </p>
          </div>

          <button onClick={() => setActiveTab('AI Career Assistant')}>
            Explore Assistant <ArrowRight size={15} />
          </button>
        </motion.section>


        {selectedOpportunity && (() => {
          const skillMatch = getOpportunitySkillMatch(selectedOpportunity)
          const saved = isOpportunitySaved(selectedOpportunity)

          return (
            <div className="opportunity-modal-overlay" onClick={() => setSelectedOpportunity(null)}>
              <div
                className="opportunity-modal"
                onClick={(event) => event.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedOpportunity.role} details`}
              >
                <button
                  className="opportunity-modal-close"
                  onClick={() => setSelectedOpportunity(null)}
                  aria-label="Close opportunity details"
                  type="button"
                >
                  ×
                </button>

                <div className="opportunity-modal-company">
                  <div
                    className="opportunity-company-logo"
                    style={{ background: selectedOpportunity.color || "#269edb" }}
                  >
                    {selectedOpportunity.logo || selectedOpportunity.company?.charAt(0) || "O"}
                  </div>
                  <div className="opportunity-modal-company-text">
                    <span className="job-type">{selectedOpportunity.type || "Opportunity"}</span>
                    <h3>{selectedOpportunity.company}</h3>
                  </div>
                </div>

                <h2>{selectedOpportunity.role}</h2>

                <div className="opportunity-modal-info">
                  <div>
                    <span className="opportunity-modal-label">LOCATION</span>
                    <p>{selectedOpportunity.location || "Not specified"}</p>
                  </div>
                  {selectedOpportunity.duration && (
                    <div>
                      <span className="opportunity-modal-label">DURATION</span>
                      <p>{selectedOpportunity.duration}</p>
                    </div>
                  )}
                  {selectedOpportunity.stipend && (
                    <div>
                      <span className="opportunity-modal-label">STIPEND</span>
                      <p>{selectedOpportunity.stipend}</p>
                    </div>
                  )}
                  {(selectedOpportunity.deadline || selectedOpportunity.applyBy) && (
                    <div>
                      <span className="opportunity-modal-label">APPLICATION DEADLINE</span>
                      <p>{selectedOpportunity.deadline || selectedOpportunity.applyBy}</p>
                    </div>
                  )}
                </div>

                <section className="opportunity-match-section">
                  <div className="opportunity-match-heading">
                    <div>
                      <span className="opportunity-modal-label">YOUR SKILL MATCH</span>
                      <h3>{skillMatch.percentage}%</h3>
                    </div>
                    <span className="opportunity-match-count">
                      {skillMatch.matched.length} of {skillMatch.requiredSkills.length} skills matched
                    </span>
                  </div>

                  <div className="opportunity-match-track">
                    <div
                      className="opportunity-match-fill"
                      style={{ width: `${skillMatch.percentage}%` }}
                    />
                  </div>

                  <span className="opportunity-modal-label">REQUIRED SKILLS</span>
                  <div className="opportunity-skill-comparison">
                    {skillMatch.matched.map((skill) => (
                      <span className="opportunity-comparison-chip matched" key={`matched-${skill}`}>
                        ✓ {skill}
                      </span>
                    ))}
                    {skillMatch.missing.map((skill) => (
                      <span className="opportunity-comparison-chip missing" key={`missing-${skill}`}>
                        + {skill}
                      </span>
                    ))}
                    {!skillMatch.requiredSkills.length && (
                      <p className="opportunity-match-note">Required skills have not been specified.</p>
                    )}
                  </div>

                  {skillMatch.missing.length > 0 && (
                    <div className="opportunity-missing-section">
                      <p>Skills to develop for this opportunity:</p>
                      <div className="opportunity-skill-chips">
                        {skillMatch.missing.map((skill) => (
                          <span className="opportunity-skill-chip" key={`learn-${skill}`}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {skillMatch.requiredSkills.length > 0 && skillMatch.missing.length === 0 && (
                    <p className="opportunity-match-success">
                      ✓ You have all the listed required skills in your profile.
                    </p>
                  )}
                </section>

                {selectedOpportunity.description && (
                  <p className="opportunity-modal-description">{selectedOpportunity.description}</p>
                )}

                <div className="opportunity-modal-actions">
                  <button
                    className="opportunity-apply-btn"
                    onClick={() => handleApplyNow(selectedOpportunity)}
                    type="button"
                  >
                    Apply Now <ArrowRight size={16} />
                  </button>
                  <button
                    className="opportunity-save-btn"
                    onClick={() => toggleSavedOpportunity(selectedOpportunity)}
                    type="button"
                    aria-pressed={saved}
                  >
                    {saved ? "♥ Saved" : "♡ Save Opportunity"}
                  </button>
                </div>
              </div>
            </div>
          )
        })()}
        <footer className="dashboard-footer">
          © 2026 SkillBridge. Connecting Skills with Opportunities.
        </footer>

                </>
        )}
      </main>
    </div>
  )
}

export default StudentDashboard