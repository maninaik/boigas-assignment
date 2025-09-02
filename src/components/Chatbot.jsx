import React from 'react'
import ChatHeader from './ChatHeader'
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'

const Chatbot = () => {
  return (
    <div className="chatbot">
        <ChatHeader />
        <ChatMessages />
        <ChatInput />
    </div>
  )
}

export default Chatbot