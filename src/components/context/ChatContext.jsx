import React, { createContext, useContext, useMemo, useState } from 'react'

// Chat message shape: { id: string, role: 'user' | 'assistant' | 'system', content: string }
const ChatContext = createContext(null)

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)


  const onLike = async (id) => {
    // backend api call 
    console.log('on like', id)
  }

  const onDislike = async (id) => {
    // backend api call
    console.log('on dislike', id)
  }

  const sendMessage = async () => {
    if (!input.trim() || loading) return
    setError(null)

    const userMessage = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      role: 'user',
      content: input.trim(),
    }

    // Optimistically add the user's message
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    try {
      // Call the real chat API
      let assistantText = ''
      let sourceName = ''
      let sourceLink = ''
      let responseId = ''
      try {
        const res = await fetch('/api/chat', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': '*/*',
            },
            body: JSON.stringify({
              user_query: userMessage.content,
              last_response_id: messages.length > 1 ? messages[messages.length - 1].id : null,
            }),
          })
          if (!res.ok) {
            throw new Error(`API error: ${res.status}`)
          }
          const data = await res.json()
        // Use the user_query as the echo for now, since that's what the API returns in your example
        // Replace with the actual assistant response field when available
        assistantText = data.response || 'No response from assistant.'
        sourceName = data.source_name
        sourceLink = data.source_link
        responseId = data.response_id


      } catch (err) {
        assistantText = 'Failed to get response from assistant.'
      }

    console.log('response_id', responseId)
      const assistantMessage = {
        id: responseId,
        role: 'bot',
        content: assistantText,
        sourceName: sourceName,
        sourceLink,
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (e) {
      setError(e?.message || 'Something went wrong sending your message')
    } finally {
      setLoading(false)
    }
  }

  const value = useMemo(() => ({
    messages,
    setMessages,
    input,
    setInput,
    loading,
    error,
    sendMessage,
    onDislike,
    onLike
  }), [messages, input, loading, error])

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used within a ChatProvider')
  return ctx
}

export default ChatContext


