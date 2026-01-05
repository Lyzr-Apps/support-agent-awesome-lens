interface WelcomeMessageProps {
  onQuestionClick: (question: string) => void
}

export function WelcomeMessage({ onQuestionClick }: WelcomeMessageProps) {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex gap-3 w-full">
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
          <span className="text-xs font-semibold">AI</span>
        </div>

        <div className="flex-1">
          <div className="px-4 py-3 rounded-lg bg-white border border-gray-200 rounded-bl-none">
            <p className="text-sm text-gray-900 font-medium mb-3">How can we help you today?</p>

            <p className="text-xs text-gray-600 mb-3">
              Ask us anything about our products, pricing, or services. We are here to help.
            </p>

            <div className="space-y-2">
              <p className="text-xs text-gray-600 font-medium">Popular questions:</p>
              <button
                onClick={() => onQuestionClick('What are your pricing plans?')}
                className="w-full text-left text-xs px-2 py-1 rounded border border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700 transition-colors truncate"
              >
                What are your pricing plans?
              </button>
              <button
                onClick={() => onQuestionClick('How do I get started?')}
                className="w-full text-left text-xs px-2 py-1 rounded border border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700 transition-colors truncate"
              >
                How do I get started?
              </button>
              <button
                onClick={() => onQuestionClick('Do you offer a free trial?')}
                className="w-full text-left text-xs px-2 py-1 rounded border border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700 transition-colors truncate"
              >
                Do you offer a free trial?
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
