import React from 'react'
import { useChat } from './context/ChatContext'
import FeedbackButtons from './FeedbackButton'

const ChatMessages = () => {
  const { messages, error, loading, onLike, onDislike } = useChat()

  return (
    <div className="chat-messages">
      {messages.length === 0 && <div>No messages yet</div>}
      {messages.map((m) => (
        <>
        <div key={m.id} className={m.role === 'user' ? 'user-message message' : 'bot-message message'}>
            <div className="message-content">
              {m.content}

            {
                m.sourceName 
                &&
                <p> source - {m.sourceName}</p>
            }


              
            </div>

        </div>
        {
             m.sourceName 
             &&
        <div className='source-link'><a href={m.sourceLink} target='_blank'>source</a></div>
        }
        {
                m.role !== 'user' 
                &&
                <FeedbackButtons onLike={() => onLike(m.id)} onDislike={() => onDislike(m.id)}/>
            }



        </>

        
      ))}
      {loading && (
        <div className="typing">
          <span className="dots">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </span>
        </div>
      )}
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </div>
  )
}

export default ChatMessages