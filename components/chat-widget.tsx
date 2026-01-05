import { FiMessageCircle } from 'react-icons/fi'

interface ChatWidgetProps {
  onOpen: () => void
}

export function ChatWidget({ onOpen }: ChatWidgetProps) {
  return (
    <button
      onClick={onOpen}
      className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center group"
      aria-label="Open chat"
    >
      <FiMessageCircle className="w-8 h-8" />
      <span className="absolute inset-0 rounded-full bg-blue-600 opacity-75 group-hover:opacity-0 transition-opacity duration-200" />
    </button>
  )
}
