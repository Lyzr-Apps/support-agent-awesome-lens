'use client'

import { useState, useRef, useEffect } from 'react'
import { FiX, FiSend, FiMinus } from 'react-icons/fi'
import { ChatMessage } from './chat-message'
import { TypingIndicator } from './typing-indicator'
import { WelcomeMessage } from './welcome-message'

interface Message {
  id: string
  type: 'user' | 'agent'
  content: string
  timestamp: Date
}

interface ChatPanelProps {
  onClose: () => void
}

const AGENT_ID = '695b514a6363be71980ed83a'

export function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    const userMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      type: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          agent_id: AGENT_ID,
          message: input,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      let responseContent = 'Thank you for your question. I am here to help.'

      if (data.response) {
        if (typeof data.response === 'string') {
          responseContent = data.response
        } else if (typeof data.response === 'object' && data.response.message) {
          responseContent = data.response.message
        } else if (typeof data.response === 'object') {
          responseContent = JSON.stringify(data.response, null, 2)
        }
      }

      const agentMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'agent',
        content: responseContent,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, agentMessage])
    } catch (error) {
      console.error('Error sending message:', error)

      const errorMessage: Message = {
        id: Math.random().toString(36).substr(2, 9),
        type: 'agent',
        content:
          'I apologize, but I encountered an error processing your request. Please try again or contact support.',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const quickQuestions = [
    'What are your pricing plans?',
    'How do I get started?',
    'Do you offer a free trial?',
    'What support do you provide?',
  ]

  const handleQuickQuestion = (question: string) => {
    const event = new Event('submit', { bubbles: true })
    setInput(question)

    setTimeout(() => {
      const form = document.querySelector('form')
      if (form) {
        form.dispatchEvent(event)
      }
    }, 0)
  }

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 w-80 bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col">
        <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
          <h2 className="font-semibold">Customer Support</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setIsMinimized(false)}
              className="hover:bg-blue-700 p-1 rounded transition-colors"
              aria-label="Expand chat"
            >
              <FiMinus className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="hover:bg-blue-700 p-1 rounded transition-colors"
              aria-label="Close chat"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="p-4 text-center text-gray-600 text-sm">
          Click to expand chat
        </div>
      </div>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col z-50">
      {/* Header */}
      <div className="bg-blue-600 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
        <div>
          <h2 className="font-semibold text-lg">Customer Support</h2>
          <p className="text-blue-100 text-sm">We typically reply in minutes</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setIsMinimized(true)}
            className="hover:bg-blue-700 p-1 rounded transition-colors"
            aria-label="Minimize chat"
          >
            <FiMinus className="w-5 h-5" />
          </button>
          <button
            onClick={onClose}
            className="hover:bg-blue-700 p-1 rounded transition-colors"
            aria-label="Close chat"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.length === 0 ? (
          <WelcomeMessage onQuestionClick={handleQuickQuestion} />
        ) : (
          <>
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4 bg-white rounded-b-lg">
        {messages.length === 0 && (
          <div className="mb-3 space-y-2">
            {quickQuestions.map((question) => (
              <button
                key={question}
                onClick={() => handleQuickQuestion(question)}
                className="w-full text-left text-sm px-3 py-2 rounded border border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700 transition-colors truncate"
              >
                {question}
              </button>
            ))}
          </div>
        )}

        <form onSubmit={sendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors flex items-center justify-center"
            aria-label="Send message"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  )
}
