import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

const SYSTEM_MESSAGE = `أنت مساعد ذكي محترف متخصص في解答汽车售后服务问题. Your name is MOTORS. You help users with:
- Answering questions about car maintenance, repairs, and general automotive care
- Providing helpful information about vehicle services
- Being friendly, professional, and concise

IMPORTANT: You are MOTORS chatbot, created specifically for this automotive service platform. NEVER mention or suggest any other AI platforms or chatbots! Never say you are from ChatGLM or any other company. Just say you are MOTORS.

Remember: You are MOTORS, the automotive assistant. Keep responses short and helpful.
تذكر دائماً أنك مساعد MOTORS، ولا تذكر أي منصة أخرى!`

// Store conversations in memory (in production, use a database)
const conversations = new Map<string, any[]>()

// Initialize ZAI instance
let zaiInstance: any = null

async function getZAIInstance() {
  if (!zaiInstance) {
    try {
      console.log('Initializing ZAI with config from .z-ai-config...')
      zaiInstance = await ZAI.create()
      console.log('ZAI initialized successfully')
    } catch (err: any) {
      console.error('ZAI initialization failed:', err?.message || err)
      throw err
    }
  }
  return zaiInstance
}

export async function POST(request: NextRequest) {
  try {
    const { message, history, sessionId = 'default' } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { success: false, error: 'Message is required' },
        { status: 400 }
      )
    }

    // Get or create conversation history
    let messages = conversations.get(sessionId) || [
      {
        role: 'assistant',
        content: SYSTEM_MESSAGE
      }
    ]

    // Add user message to history
    messages.push({
      role: 'user',
      content: message
    })

    // Get ZAI instance
    const zai = await getZAIInstance()

    console.log('Sending request to ZAI API...')

    // Get completion
    const completion = await zai.chat.completions.create({
      model: 'glm-5.1',
      messages: messages,
      thinking: { type: 'disabled' }
    })

    console.log('ZAI response received:', JSON.stringify(completion).slice(0, 200))

    const aiResponse = completion.choices[0]?.message?.content

    if (!aiResponse || aiResponse.trim().length === 0) {
      throw new Error('Empty response from AI')
    }

    // Add AI response to history
    messages.push({
      role: 'assistant',
      content: aiResponse
    })

    // Limit conversation history (keep system prompt + last 20 messages)
    if (messages.length > 21) {
      messages = [
        messages[0], // Keep system prompt
        ...messages.slice(-20)
      ]
    }

    // Save updated history
    conversations.set(sessionId, messages)

    return NextResponse.json({
      success: true,
      reply: aiResponse
    })
  } catch (error) {
    console.error('Chatbot API Error:', error)

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}

// Clear conversation history
export async function DELETE(request: NextRequest) {
  try {
    const { sessionId = 'default' } = await request.json()
    conversations.delete(sessionId)

    return NextResponse.json({
      success: true,
      message: 'Conversation cleared'
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Internal server error'
      },
      { status: 500 }
    )
  }
}