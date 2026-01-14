import React,{useEffect} from 'react'
import {io} from 'socket.io-client'

const App = () => {
  const socket = io('http://localhost:4000/')  // backen origin or local host
  useEffect(() => {
   socket.on('connect',()=>{
    console.log(`Connected : ${socket.id}`);

    socket.on('Welcome',(welcomeMsg)=>{
      console.log(welcomeMsg);
      
    });

  return ()=>{
    socket.disconnect()
  }
    
   })
  }, [])
  
  return (
    <div>
      <h1>Chating App</h1>
    </div>
  )
}

export default App
