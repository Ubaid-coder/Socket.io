const http = require("http")
const express = require("express");
const { Server } = require("socket.io");


const app = express();
const server = http.createServer(app);
const io = new Server(server)

app.use(express.static("public"));

io.on("connection", (socket) =>{
    console.log('User connected',socket.id);
    socket.on("user-msg", data => {
       io.emit("send-msg", data)
    })
})

server.listen(4000, () => console.log('Server started at port 4000'));