
import { useState } from 'react'

function Chatbot() {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!question.trim() || loading) return

    const userQuestion = question.trim()

    setMessages((prev) => [
      ...prev,
      { role: 'user', text: userQuestion }
    ])
    setQuestion('')
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userQuestion })
      })

      if (!response.ok) throw new Error('Chat request failed')

      const data = await response.json()

      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: data.answer }
      ])
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'bot', text: 'Unable to connect. Please check the backend.' }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="chatbot-section">
      <h2>StockPulse AI Assistant</h2>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.role}`}>
            <strong>{message.role === 'user' ? 'You' : 'Assistant'}:</strong>
            <p>{message.text}</p>
          </div>
        ))}

        {loading && <p>Assistant is thinking...</p>}
      </div>

      <div className="chat-input">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask about StockPulse Lite..."
        />
        <button onClick={sendMessage} disabled={loading || !question.trim()}>
          Send
        </button>
      </div>
    </section>
  )
}

export default Chatbot
