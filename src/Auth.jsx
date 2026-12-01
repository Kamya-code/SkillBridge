

import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from './supabase'
import './Auth.css'

function Auth({ onBack, onSuccess, initialMode = 'login' }) {
  const [isLogin, setIsLogin] = useState(initialMode !== 'register')
  const [role, setRole] = useState('student')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleAuth = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError('')
    setSuccess('')

    const formData = new FormData(e.currentTarget)

    const fullName = formData.get('fullName')
    const email = formData.get('email')
    const password = formData.get('password')
    const college = formData.get('college')
    const company = formData.get('company')

    try {
      if (isLogin) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error

        setSuccess('Login successful! Welcome to SkillBridge.')

        // Open dashboard after successful login
        onSuccess?.(data.user)
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              role,
              college: college || null,
              company: company || null,
            },
          },
        })

        if (error) throw error

        if (data.session) {
          setSuccess('Account created successfully!')
          onSuccess?.(data.user)
        } else {
          setSuccess(
            'Account created! Please check your email to verify your account.'
          )
        }
      }
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleSocialLogin = async (provider) => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: window.location.origin,
        },
      })

      if (error) throw error
    } catch (err) {
      setError(err.message || `${provider} login failed.`)
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <motion.div
        className="auth-container"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="auth-left">
          <button className="auth-back" onClick={onBack}>
            ← Back to Home
          </button>

          <div className="auth-brand">
            <span className="brand-icon">S</span>
            SkillBridge
          </div>

          <div className="auth-welcome">
            <span className="tag">ACADEMIA MEETS INDUSTRY</span>

            <h1>
              Build your skills.
              <span> Shape your future.</span>
            </h1>

            <p>
              Connect your learning with real-world opportunities.
              Start your career journey with SkillBridge.
            </p>
          </div>

          <div className="auth-bottom">
            <span>Learn.</span>
            <span>Assess.</span>
            <span>Grow.</span>
            <span>Achieve.</span>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form">
            <div className="auth-heading">
              <span className="tag">
                {isLogin ? 'WELCOME BACK' : 'GET STARTED'}
              </span>

              <h2>
                {isLogin ? 'Login to SkillBridge' : 'Create your account'}
              </h2>

              <p>
                {isLogin
                  ? 'Enter your details to continue your journey.'
                  : 'Join SkillBridge and unlock new opportunities.'}
              </p>
            </div>

            <div className="role-selector">
              <button
                type="button"
                className={role === 'student' ? 'role-active' : ''}
                onClick={() => setRole('student')}
              >
                🎓 Student
              </button>

              <button
                type="button"
                className={role === 'company' ? 'role-active' : ''}
                onClick={() => setRole('company')}
              >
                🏢 Company
              </button>
            </div>

            <form onSubmit={handleAuth}>
              {!isLogin && (
                <div className="auth-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {!isLogin && role === 'student' && (
                <div className="auth-field">
                  <label>College / University</label>
                  <input
                    type="text"
                    name="college"
                    placeholder="Enter your college name"
                    required
                  />
                </div>
              )}

              {!isLogin && role === 'company' && (
                <div className="auth-field">
                  <label>Company Name</label>
                  <input
                    type="text"
                    name="company"
                    placeholder="Enter your company name"
                    required
                  />
                </div>
              )}

              <div className="auth-field">
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  minLength={6}
                  required
                />
              </div>

              {error && (
                <p className="auth-message auth-error">
                  {error}
                </p>
              )}

              {success && (
                <p className="auth-message auth-success">
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading
                  ? 'Please wait...'
                  : isLogin
                    ? 'Login to Account →'
                    : 'Create Account →'}
              </button>
            </form>

            <div className="auth-divider">
              <span>OR CONTINUE WITH</span>
            </div>

            <div className="social-login">
              <button
                type="button"
                className="social-button"
                onClick={() => handleSocialLogin('google')}
                disabled={loading}
              >
                <span className="google-icon">G</span>
                Google
              </button>

              <button
                type="button"
                className="social-button"
                onClick={() => handleSocialLogin('github')}
                disabled={loading}
              >
                <span className="github-icon">⌘</span>
                GitHub
              </button>
            </div>

            <div className="auth-switch">
              {isLogin
                ? "Don't have an account?"
                : 'Already have an account?'}

              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setError('')
                  setSuccess('')
                }}
              >
                {isLogin ? ' Register' : ' Login'}
              </button>
            </div>

            <p className="auth-terms">
              By continuing, you agree to SkillBridge's Terms
              and Privacy Policy.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Auth
