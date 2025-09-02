import React from 'react'
import { useChat } from './context/ChatContext'

const ChatInput = () => {
  const { input, setInput, sendMessage, loading } = useChat()

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message here"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={loading}
        />
        <button onClick={sendMessage} disabled={loading || !input.trim()}>
          {loading ? 'Sending...' : 'Send'}
        </button>
    </div>
  )
}

export default ChatInput