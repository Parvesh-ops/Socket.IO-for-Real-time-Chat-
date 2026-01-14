import express from 'express'
import dotenv from 'dotenv'
import http from 'http'
import { Server } from 'socket.io'
import cors from 'cors'

dotenv.config()

const app = express()
const server = http.createServer(app)
const PORT = process.env.PORT

//server io
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",  // frontend orign / local host
        credentials: true
    }
});
 
io.on('connection', (socket) => {
    console.log("User connected!!");
    console.log('Id', socket.id);

    socket.emit('Welcome',`Welcome to the server `)  //-> emit : Send event
    socket.broadcast.emit('Welcome',`${socket.id} : joined the group`)  //-> broadcast : Send to others

    socket.on('disconnect',()=>{
        console.log(`User disconnected : ${socket.id}`);
        
    })

})

//middelware
app.use(cors())

//Test routes
app.get('/', (req, res) => {
    res.send('Learning socket.io')
})

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);

})