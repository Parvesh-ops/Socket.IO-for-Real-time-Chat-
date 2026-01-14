import React, { useEffect, useState, useRef } from 'react'
import { io } from 'socket.io-client'

const App = () => {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([])
  const socketRef = useRef(null)

  // send message
  const handleSubmit = (e) => {
    e.preventDefault()

    if (message.trim() === '') return
    // emit via the socket instance in the ref
    if (socketRef.current) socketRef.current.emit('message', message)
    setMessage('')
  }

  useEffect(() => {
    // create socket when component mounts
    const socket = io('http://localhost:4000')
    socketRef.current = socket

    socket.on('connect', () => {
      console.log(`Connected: ${socket.id}`)
    })

    socket.on('Welcome', (msg) => {
      console.log(msg)
    })

    socket.on('receive-message', (msg) => {
      setMessages((prev) => [...prev, msg])
    })

    // cleanup on unmount
    return () => {
      socket.off('receive-message')
      socket.disconnect()
      socketRef.current = null
    }
  }, [])

  return (
    <div style={{ padding: '20px' }}>
      <h1>Chatting App</h1>

      <div style={{ border: '1px solid #ccc', padding: '10px', minHeight: '200px' }}>
        {messages.map((msg, index) => (
          <p key={index}>
            {msg}
          </p>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}

export default App
