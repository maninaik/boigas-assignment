
const FeedbackButtons = ({ onLike, onDislike }) => {
  return (
    <div className="message-actions" style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
      <button
        aria-label="Like"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '18px',
          color: '#4caf50'
        }}
        title="Like"
        onClick={onLike}
      >
        {/* Thumbs up SVG */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 10.5V17C2 17.5523 2.44772 18 3 18H7.5C7.77614 18 8 17.7761 8 17.5V9.5C8 9.22386 7.77614 9 7.5 9H3C2.44772 9 2 9.44772 2 10V10.5Z" fill="#4caf50"/>
          <path d="M8 9V4.5C8 3.11929 9.11929 2 10.5 2C11.3284 2 12 2.67157 12 3.5V7H16.382C17.2346 7 17.8722 7.83254 17.6602 8.65806L16.1602 14.1581C16.0122 14.7012 15.5272 15.0833 14.9642 15.0833H8" stroke="#4caf50" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      <button
        aria-label="Dislike"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '18px',
          color: '#f44336'
        }}
        title="Dislike"
        onClick={onDislike}
      >
        {/* Thumbs down SVG */}
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 9.5V3C2 2.44772 2.44772 2 3 2H7.5C7.77614 2 8 2.22386 8 2.5V10.5C8 10.7761 7.77614 11 7.5 11H3C2.44772 11 2 10.5523 2 10V9.5Z" fill="#f44336"/>
          <path d="M8 11V15.5C8 16.8807 9.11929 18 10.5 18C11.3284 18 12 17.3284 12 16.5V13H16.382C17.2346 13 17.8722 12.1675 17.6602 11.3419L16.1602 5.84194C16.0122 5.29881 15.5272 4.91667 14.9642 4.91667H8" stroke="#f44336" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  )
}

export default FeedbackButtons