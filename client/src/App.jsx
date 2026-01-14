import React from 'react'
import {io} from 'socket.io-client'

const App = () => {
  const socket = io('http://localhost:4000/')  // backen origin or local host
  return (
    <div>
      <h1>Chating App</h1>
    </div>
  )
}

export default App
