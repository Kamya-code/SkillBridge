
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from './supabase'
import {
  ArrowLeft,
  Camera,
  Check,
  GraduationCap,
  UserRound,
  BriefcaseBusiness,
  Sparkles,
  Save,
  Upload,
  X
} from 'lucide-react'
import './StudentProfile.css'

const avatars = [
  '👩🏻‍💻', '👨🏻‍💻', '🧑🏻‍🎓', '👩🏽‍🎓',
  '👨🏽‍🎓', '👩🏻‍🚀', '🧑🏻‍🚀', '🦊',
  '🐼', '🐱', '🐻', '🐸',
  '🦋', '🐰', '🦄', '🐨',
  '🌻', '🍓', '🌈', '⭐'
]

const colors = [
  '#DDF3FF', '#DDF8F0', '#FCE7F3', '#F3E8FF',
  '#FEF3C7', '#FFE4D6', '#E0E7FF', '#E5E7EB'
]

const skillOptions = [
  'C++', 'Python', 'Java', 'SQL', 'React',
  'HTML/CSS', 'Machine Learning', 'Data Science',
  'Communication', 'Teamwork', 'Problem Solving'
]

const STORAGE_KEY = 'skillbridgeStudentProfile'

function StudentProfile({ onBack }) {
  const [avatar, setAvatar] = useState('👩🏻‍💻')
  const [avatarColor, setAvatarColor] = useState(colors[0])
  const [photo, setPhoto] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [college, setCollege] = useState('')
  const [course, setCourse] = useState('B.Tech')
  const [branch, setBranch] = useState('AIML')
  const [year, setYear] = useState('2nd Year')
  const [bio, setBio] = useState('')
  const [skills, setSkills] = useState([])
  const [saved, setSaved] = useState(false)

  // LOAD SAVED PROFILE WHEN PAGE OPENS
  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem(STORAGE_KEY)

      if (storedProfile) {
        const profile = JSON.parse(storedProfile)

        setAvatar(profile.avatar || '👩🏻‍💻')
        setAvatarColor(profile.avatarColor || colors[0])
        setPhoto(profile.photo || '')
        setName(profile.name || '')
        setEmail(profile.email || '')
        setCollege(profile.college || '')
        setCourse(profile.course || 'B.Tech')
        setBranch(profile.branch || 'AIML')
        setYear(profile.year || '2nd Year')
        setBio(profile.bio || '')
        setSkills(Array.isArray(profile.skills) ? profile.skills : [])

        setSaved(true)
      }
    } catch (error) {
      console.error('Unable to load saved profile:', error)
    }
  }, [])
  // AUTO-FILL PROFILE FROM SUPABASE AUTH
  useEffect(() => {
    let active = true

    const loadAuthProfile = async () => {
      const { data, error } = await supabase.auth.getUser()

      if (error) {
        console.error("Unable to load authenticated user:", error.message)
        return
      }

      if (!active || !data.user) return

      const user = data.user
      const metadata = user.user_metadata || {}

      setName((current) => current || metadata.full_name || "")
      setEmail((current) => current || user.email || "")
      setCollege((current) => current || metadata.college || "")
    }

    loadAuthProfile()

    return () => {
      active = false
    }
  }, [])

  const handlePhoto = (event) => {
    const file = event.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file.')
      return
    }

    if (file.size > 2 * 1024 * 1024) {
      alert('Image size should be less than 2 MB.')
      return
    }

    const reader = new FileReader()

    reader.onload = () => {
      setPhoto(reader.result)
      setSaved(false)
    }

    reader.readAsDataURL(file)

    event.target.value = ''
  }

  const toggleSkill = (skill) => {
    setSkills((previous) =>
      previous.includes(skill)
        ? previous.filter((item) => item !== skill)
        : [...previous, skill]
    )

    setSaved(false)
  }

  // SAVE PROFILE
  // SAVE PROFILE
const saveProfile = () => {
  console.log("SAVE PROFILE FUNCTION CALLED");

  const profile = {
      avatar,
      avatarColor,
      photo,
      name,
      email,
      college,
      course,
      branch,
      year,
      bio,
      skills
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile))
      setSaved(true)
    } catch (error) {
      console.error('Profile save error:', error)
      alert('Unable to save profile. Try using a smaller image.')
    }
  }

  return (
    <div className="profile-page">

      <div className="profile-topbar">
        <button className="profile-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="profile-brand">
          <div className="profile-brand-icon">
            <GraduationCap size={21} />
          </div>
          SkillBridge
        </div>
      </div>

      <div className="profile-container">

        <motion.div
          className="profile-heading"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="profile-eyebrow">
            <Sparkles size={15} /> YOUR PROFILE
          </span>

          <h1>Build your professional identity.</h1>

          <p>
            Tell us about yourself and let opportunities find you.
          </p>
        </motion.div>

        <div className="profile-layout">

          <motion.div
            className="profile-main-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >

            <div className="profile-section-title">
              <UserRound size={20} />
              <div>
                <h2>Personal Information</h2>
                <p>Let's get to know you better.</p>
              </div>
            </div>

            <div className="avatar-section">

              <div className="avatar-preview">
                <div
                  className="avatar-circle"
                  style={{ background: avatarColor }}
                >
                  {photo ? (
                    <img src={photo} alt="Profile preview" />
                  ) : (
                    <span>{avatar}</span>
                  )}
                </div>

                <label className="avatar-camera">
                  <Camera size={17} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhoto}
                    hidden
                  />
                </label>
              </div>

              <div className="avatar-info">
                <h3>Your Profile Picture</h3>
                <p>Upload a photo or choose a fun avatar.</p>

                <label className="upload-photo-btn">
                  <Upload size={15} />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhoto}
                    hidden
                  />
                </label>

                {photo && (
                  <button
                    className="remove-photo-btn"
                    onClick={() => {
                      setPhoto('')
                      setSaved(false)
                    }}
                  >
                    <X size={14} /> Remove photo
                  </button>
                )}
              </div>

            </div>

            <div className="avatar-customizer">

              <h3>Choose Your Avatar</h3>
              <p>Pick a sticker that represents you!</p>

              <div className="avatar-grid">
                {avatars.map((item) => (
                  <button
                    key={item}
                    className={`avatar-option ${avatar === item && !photo ? 'selected' : ''}`}
                    onClick={() => {
                      setAvatar(item)
                      setPhoto('')
                      setSaved(false)
                    }}
                  >
                    {item}

                    {avatar === item && !photo && (
                      <span className="avatar-check">
                        <Check size={11} />
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <h3 className="color-heading">
                Choose Background Color
              </h3>

              <div className="avatar-colors">
                {colors.map((color) => (
                  <button
                    key={color}
                    className={`color-option ${avatarColor === color ? 'color-selected' : ''}`}
                    style={{ background: color }}
                    onClick={() => {
                      setAvatarColor(color)
                      setSaved(false)
                    }}
                    aria-label={`Select ${color} background`}
                  >
                    {avatarColor === color && <Check size={16} />}
                  </button>
                ))}
              </div>

            </div>

            <div className="profile-divider" />

            <div className="profile-section-title">
              <UserRound size={20} />
              <div>
                <h2>Basic Details</h2>
                <p>Enter your personal information.</p>
              </div>
            </div>

            <div className="profile-form-grid">

              <div className="profile-input-group">
                <label>Full Name</label>
                <input
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setSaved(false)
                  }}
                  placeholder="Enter your full name"
                />
              </div>

              <div className="profile-input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setSaved(false)
                  }}
                  placeholder="Enter your email"
                />
              </div>

              <div className="profile-input-group full-width">
                <label>About Me</label>
                <textarea
                  value={bio}
                  onChange={(e) => {
                    setBio(e.target.value)
                    setSaved(false)
                  }}
                  placeholder="Write a short introduction about yourself..."
                  rows="4"
                />
              </div>

            </div>

            <div className="profile-divider" />

            <div className="profile-section-title">
              <GraduationCap size={21} />
              <div>
                <h2>Education Details</h2>
                <p>Share your academic background.</p>
              </div>
            </div>

            <div className="profile-form-grid">

              <div className="profile-input-group full-width">
                <label>College / University</label>
                <input
                  value={college}
                  onChange={(e) => {
                    setCollege(e.target.value)
                    setSaved(false)
                  }}
                  placeholder="Enter college name"
                />
              </div>

              <div className="profile-input-group">
                <label>Degree</label>
                <select
                  value={course}
                  onChange={(e) => {
                    setCourse(e.target.value)
                    setSaved(false)
                  }}
                >
                  <option>B.Tech</option>
                  <option>B.E.</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>M.Tech</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="profile-input-group">
                <label>Branch</label>
                <input
                  value={branch}
                  onChange={(e) => {
                    setBranch(e.target.value)
                    setSaved(false)
                  }}
                  placeholder="e.g. AIML, CSE"
                />
              </div>

              <div className="profile-input-group full-width">
                <label>Current Year</label>
                <select
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value)
                    setSaved(false)
                  }}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                  <option>Graduate</option>
                </select>
              </div>

            </div>

            <div className="profile-divider" />

            <div className="profile-section-title">
              <BriefcaseBusiness size={21} />
              <div>
                <h2>Skills & Expertise</h2>
                <p>Select the skills you currently have.</p>
              </div>
            </div>

            <div className="skill-selection">
              {skillOptions.map((skill) => (
                <button
                  key={skill}
                  className={`profile-skill-chip ${skills.includes(skill) ? 'skill-selected' : ''}`}
                  onClick={() => toggleSkill(skill)}
                >
                  {skills.includes(skill) && <Check size={13} />}
                  {skill}
                </button>
              ))}
            </div>

            <div className="profile-save-area">
              {saved && (
                <span className="profile-saved-message">
                  <Check size={16} /> Profile saved successfully!
                </span>
              )}

              <button
                className="save-profile-btn"
                onClick={saveProfile}
              >
                <Save size={17} />
                Save Profile
              </button>
            </div>

          </motion.div>

          <motion.aside
            className="profile-side-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="preview-label">LIVE PREVIEW</span>

            <div
              className="live-avatar"
              style={{ background: avatarColor }}
            >
              {photo ? (
                <img src={photo} alt="Your avatar" />
              ) : (
                avatar
              )}
            </div>

            <h2>{name || 'Your Name'}</h2>
            <p>{branch} Student</p>

            <div className="preview-college">
              <GraduationCap size={16} />
              {college || 'Your College'}
            </div>

            <div className="preview-skills">
              <h4>Your Skills</h4>

              <div>
                {skills.length > 0 ? (
                  skills.slice(0, 5).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))
                ) : (
                  <small>Your selected skills will appear here.</small>
                )}
              </div>
            </div>

            <div className="preview-note">
              <Sparkles size={17} />
              Your profile helps companies discover your potential.
            </div>

          </motion.aside>

        </div>
      </div>
    </div>
  )
}

export default StudentProfile
