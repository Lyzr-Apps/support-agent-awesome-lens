/**
 * MAIN PAGE - Build your UI here!
 *
 * FILE STRUCTURE (DO NOT CHANGE):
 * - app/page.tsx       ← YOU ARE HERE - main page
 * - app/layout.tsx     ← root layout (pre-configured)
 * - app/error.tsx      ← error boundary (pre-configured)
 * - app/not-found.tsx  ← 404 page (pre-configured)
 * - app/loading.tsx    ← loading state (pre-configured)
 * - app/api/           ← API routes
 * - src/components/ui/ ← shadcn/ui components
 * - src/lib/utils.ts   ← cn() helper
 *
 * ⚠️ NEVER create src/app/ - files go in app/ directly!
 * ⚠️ NEVER create error.tsx, not-found.tsx - use the ones here!
 * ⚠️ NEVER import from 'next/document' - App Router doesn't use it!
 */

'use client'

import { useState } from 'react'
import { ChatWidget } from '@/components/chat-widget'
import { ChatPanel } from '@/components/chat-panel'

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Welcome to Our Support Center
        </h1>
        <p className="text-gray-600 text-lg mb-8">
          Chat with our support agent for instant answers to your questions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Quick Links</h2>
            <ul className="space-y-3 text-gray-700">
              <li>• Check our documentation and FAQs</li>
              <li>• Browse product guides and tutorials</li>
              <li>• View pricing and plans</li>
              <li>• Contact support via chat</li>
            </ul>
          </div>

          <div className="bg-blue-50 rounded-lg p-8 border border-blue-200">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-700 mb-4">
              Our AI-powered support agent is here to help. Simply open the chat widget in the bottom-right corner and ask any question about our services.
            </p>
            <button
              onClick={() => setIsOpen(true)}
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded"
            >
              Try Chat Now
            </button>
          </div>
        </div>
      </div>

      {/* Chat Widget */}
      {!isOpen && <ChatWidget onOpen={() => setIsOpen(true)} />}

      {/* Chat Panel */}
      {isOpen && <ChatPanel onClose={() => setIsOpen(false)} />}
    </div>
  )
}
