const express = require("express")
const app = express()
const dbconnect = require('./Config/db.config')
require("dotenv").config()
const userrouter = require('./Routes/user')
const messagerouter = require('./Routes/messageRouter')
const cors = require('cors')
const { Server } = require('socket.io');
const socketHandler = require('./socket')

app.use(express.json({extended: true, limit:"50mb"}))
app.use(cors({origin:"*"}))
app.use('/user', userrouter)
app.use('/messages', messagerouter)



dbconnect()
let port = process.env.PORT || 8004 
const connection = app.listen(port,()=>{
    console.log(`Connected to port ${port}`);
    
})
const io = new Server(connection, {
  cors: { origin: "*" },
});

socketHandler(io);