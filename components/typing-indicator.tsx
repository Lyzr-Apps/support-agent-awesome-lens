export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-semibold">AI</span>
      </div>

      <div className="flex items-center gap-1 px-4 py-2 rounded-lg bg-gray-200 rounded-bl-none">
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-gray-600 animate-bounce" style={{ animationDelay: '0s' }} />
          <span className="w-2 h-2 rounded-full bg-gray-600 animate-bounce" style={{ animationDelay: '0.2s' }} />
          <span className="w-2 h-2 rounded-full bg-gray-600 animate-bounce" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    </div>
  )
}
