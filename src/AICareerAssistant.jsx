import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Bot, User, LoaderCircle, Trash2 } from 'lucide-react'
import './AICareerAssistant.css'

const API_URL = 'http://localhost:5001/api/chat'

function AICareerAssistant({ selectedRole, assessmentResults = [] }) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hey! 👋 I'm your SkillBridge AI Career Assistant. I can help you with internships, DSA, programming, skill gaps, resume preparation and career planning. What would you like to work on today?"
    }
  ])

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendMessage = async (event) => {
    event.preventDefault()

    const message = input.trim()
    if (!message || loading) return

    setMessages(prev => [...prev, { role: 'user', text: message }])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message,
          studentContext: (() => {
            let profile = {}
            try {
              profile = JSON.parse(
                localStorage.getItem('skillbridgeStudentProfile') || '{}'
              )
            } catch {
              profile = {}
            }

            const latestScores = {}
            assessmentResults.forEach((result) => {
              const skill = String(result.skill || '').trim()
              if (
                skill &&
                (!latestScores[skill] ||
                  (result.completedAt || 0) > (latestScores[skill].completedAt || 0))
              ) {
                latestScores[skill] = {
                  percentage: result.percentage,
                  level: result.level,
                  completedAt: result.completedAt
                }
              }
            })

            return {
              course: profile.course || '',
              branch: profile.branch || '',
              year: profile.year || '',
              skills: Array.isArray(profile.skills) ? profile.skills : [],
              targetRole: selectedRole || 'Software Developer',
              assessmentScores: latestScores
            }
          })()
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'I could not generate a response. Please try again.'
        }
      ])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: `Sorry, I couldn't connect to the AI service. ${error.message}. Please check that your backend is running on port 5001.`
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const suggestions = [
    'How should I prepare for Google internships?',
    'Create a DSA study roadmap for me.',
    'How can I improve my Python skills?',
    'Help me prepare my technical resume.'
  ]

  return (
    <div className="ai-chat-page">
      <div className="ai-chat-header">
        <div className="ai-chat-heading">
          <div className="ai-chat-avatar">
            <Sparkles size={25} />
          </div>
          <div>
            <span className="ai-chat-eyebrow">YOUR PERSONAL AI GUIDE</span>
            <h2>AI Career Assistant</h2>
            <p>Your learning and career companion</p>
          </div>
        </div>

        <button
          className="ai-clear-button"
          onClick={() => setMessages([
            {
              role: 'assistant',
              text: "Hello again! 👋 What would you like help with today?"
            }
          ])}
          disabled={loading}
          title="Clear conversation"
        >
          <Trash2 size={17} />
          Clear chat
        </button>
      </div>

      <div className="ai-chat-body">
        {messages.length === 1 && (
          <div className="ai-suggestions">
            <h3>What can I help you with?</h3>
            <div className="ai-suggestion-grid">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => setInput(suggestion)}
                  disabled={loading}
                >
                  <Sparkles size={15} />
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="ai-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`ai-message ${message.role === 'user' ? 'user-message' : 'bot-message'}`}
            >
              <div className="ai-message-avatar">
                {message.role === 'user'
                  ? <User size={17} />
                  : <Bot size={18} />}
              </div>
              <div className="ai-message-content">
                <span>{message.role === 'user' ? 'You' : 'SkillBridge AI'}</span>
                <p>{message.text}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="ai-message bot-message">
              <div className="ai-message-avatar">
                <Bot size={18} />
              </div>
              <div className="ai-message-content">
                <span>SkillBridge AI</span>
                <p className="ai-typing">
                  <LoaderCircle size={16} className="ai-spinner" />
                  Thinking...
                </p>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      <form className="ai-chat-input-area" onSubmit={sendMessage}>
        <input
          type="text"
          value={input}
          onChange={event => setInput(event.target.value)}
          placeholder="Ask me anything about your career..."
          disabled={loading}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          aria-label="Send message"
        >
          {loading
            ? <LoaderCircle size={19} className="ai-spinner" />
            : <Send size={19} />}
        </button>
      </form>

      <p className="ai-chat-disclaimer">
        <Sparkles size={12} /> Powered by Gemini AI · SkillBridge
      </p>
    </div>
  )
}

export default AICareerAssistant
