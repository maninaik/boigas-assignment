import React, { useState, useEffect } from 'react'
import { useChat } from './context/ChatContext'
import DeleteButton from '../icon/delete'

const ChatHistory = () => {
  const { messages, setMessages } = useChat()
  const [chatSessions, setChatSessions] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  // Load chat sessions from session storage on component mount
  useEffect(() => {
    loadChatSessions()
  }, [])

  // Save current messages to session storage whenever messages change
  useEffect(() => {
    if (messages.length > 0) {
      saveCurrentSession()
    }
  }, [messages])

  const loadChatSessions = () => {
    try {
      const savedSessions = sessionStorage.getItem('chatHistory')
      if (savedSessions) {
        setChatSessions(JSON.parse(savedSessions))
      }
    } catch (error) {
      console.error('Error loading chat sessions:', error)
    }
  }

  const saveCurrentSession = () => {
    try {
      const sessionData = {
        id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        timestamp: new Date().toISOString(),
        messages: messages,
        title: messages.length > 0 ? messages[0].content.substring(0, 50) + '...' : 'New Chat'
      }

      const existingSessions = JSON.parse(sessionStorage.getItem('chatHistory') || '[]')
      
      // Check if this is a continuation of the current session
      const currentSessionId = sessionStorage.getItem('currentSessionId')
      let updatedSessions

      if (currentSessionId) {
        // Update existing session
        updatedSessions = existingSessions.map(session => 
          session.id === currentSessionId 
            ? { ...session, messages, timestamp: new Date().toISOString() }
            : session
        )
      } else {
        // Create new session
        sessionStorage.setItem('currentSessionId', sessionData.id)
        updatedSessions = [sessionData, ...existingSessions].slice(0, 10) // Keep only last 10 sessions
      }

      sessionStorage.setItem('chatHistory', JSON.stringify(updatedSessions))
      setChatSessions(updatedSessions)
    } catch (error) {
      console.error('Error saving chat session:', error)
    }
  }

  const loadSession = (sessionId) => {
    try {
      const session = chatSessions.find(s => s.id === sessionId)
      if (session) {
        setMessages(session.messages)
        sessionStorage.setItem('currentSessionId', sessionId)
        setIsOpen(false)
      }
    } catch (error) {
      console.error('Error loading session:', error)
    }
  }

  const startNewChat = () => {
    setMessages([])
    sessionStorage.removeItem('currentSessionId')
    setIsOpen(false)
  }

  const deleteSession = (sessionId) => {
    try {
      const updatedSessions = chatSessions.filter(s => s.id !== sessionId)
      sessionStorage.setItem('chatHistory', JSON.stringify(updatedSessions))
      setChatSessions(updatedSessions)
      
      // If we're deleting the current session, start a new chat
      const currentSessionId = sessionStorage.getItem('currentSessionId')
      if (currentSessionId === sessionId) {
        startNewChat()
      }
    } catch (error) {
      console.error('Error deleting session:', error)
    }
  }

  const clearAllHistory = () => {
    try {
      sessionStorage.removeItem('chatHistory')
      sessionStorage.removeItem('currentSessionId')
      setChatSessions([])
      setMessages([])
      setIsOpen(false)
    } catch (error) {
      console.error('Error clearing history:', error)
    }
  }

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now - date) / (1000 * 60 * 60)
    
    if (diffInHours < 1) {
      return 'Just now'
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <div className="chat-history">
      <button 
        className="history-toggle"
        onClick={() => setIsOpen(!isOpen)}
        title="Chat History"
      >
        📋
      </button>
      
      {isOpen && (
        <div className="history-panel">
          <div className="history-header">
            <h3>Chat History</h3>
            <div className="history-actions">
              <button onClick={startNewChat} className="new-chat-btn">
                + New Chat
              </button>
              {chatSessions.length > 0 && (
                <button onClick={clearAllHistory} className="clear-btn">
                  Clear All
                </button>
              )}
            </div>
          </div>
          
          <div className="history-list">
            {chatSessions.length === 0 ? (
              <div className="no-history">No chat history yet</div>
            ) : (
              chatSessions.map((session) => (
                <div key={session.id} className="history-item">
                  <div 
                    className="history-content"
                    onClick={() => loadSession(session.id)}
                  >
                    <div className="history-title">{session.title}</div>
                    <div className="history-meta">
                      <span className="history-time">{formatDate(session.timestamp)}</span>
                      <span className="history-count">{session.messages.length} messages</span>
                    </div>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteSession(session.id)
                    }}
                    title="Delete chat"
                  >
                  <DeleteButton />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatHistory
