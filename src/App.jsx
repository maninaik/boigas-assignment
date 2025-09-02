import { useState } from 'react'
import Chatbot from './components/Chatbot'
import './App.css'
import ChatHistory from './components/ChatHistory'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ChatHistory />
      <Chatbot />
    </>
  )
}

export default App
