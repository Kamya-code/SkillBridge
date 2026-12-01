
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Gemini AI Configuration
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
})

// Home Route
app.get('/', (req, res) => {
  res.status(200).send('SkillBridge AI Backend is running!')
})

// Chatbot API
app.post('/api/chat', async (req, res) => {
  try {
    const { message, studentContext = {} } = req.body

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({
        error: 'Please enter a valid message.',
      })
    }

    console.log('User message:', message)
    console.log('Received student context:', {
  course: studentContext.course,
  branch: studentContext.branch,
  year: studentContext.year,
  skills: studentContext.skills,
  targetRole: studentContext.targetRole,
  assessmentSkills: Object.keys(studentContext.assessmentScores || {})
})

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL,
      contents: `
You are SkillBridge AI, a friendly and practical career mentor for college students.

Give clear, actionable, beginner-friendly guidance. Personalize your answers using the student's context below whenever relevant. Never invent skills, scores, achievements, or personal details. If information is missing, ask the student.

STUDENT CONTEXT:
${JSON.stringify({
  course: typeof studentContext.course === 'string' ? studentContext.course : '',
  branch: typeof studentContext.branch === 'string' ? studentContext.branch : '',
  year: typeof studentContext.year === 'string' ? studentContext.year : '',
  skills: Array.isArray(studentContext.skills)
    ? studentContext.skills.filter(skill => typeof skill === 'string').slice(0, 30)
    : [],
  targetRole: typeof studentContext.targetRole === 'string'
    ? studentContext.targetRole
    : 'Software Developer',
  assessmentScores: studentContext.assessmentScores &&
    typeof studentContext.assessmentScores === 'object'
    ? studentContext.assessmentScores
    : {}
}, null, 2)}

STUDENT'S QUESTION:
${message}

Respond in a supportive, practical way. Use the student's assessment scores to identify strengths and areas to improve when relevant.
`, 
    })

    console.log('Gemini response received successfully!')

    return res.status(200).json({
      reply: response.text,
    })

  } catch (error) {
    console.error('========== GEMINI API ERROR ==========')
    console.error(error)
    console.error('=======================================')

    return res.status(500).json({
      error: error.message || 'Unknown Gemini API error',
    })
  }
})

// Start Server
const PORT = process.env.PORT || 5001

app.listen(PORT, () => {
  console.log(`SkillBridge backend running on port ${PORT}`)
  console.log(`Gemini model: ${process.env.GEMINI_MODEL}`)
})
