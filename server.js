const express = require("express")

const http  = require("http")

const app = express();

const {Server} = require("socket.io")

const server = http.createServer(app);

//  cretae the middleware so that it can depart some files whilr proccesing the request


// crete a socket  server 


const io = new Server(server);       

io.on("connection" , (socket) => {
    socket.on("send-message", (message)=>{
        io.emit("server-message", message);
    })
})

app.use(express.static("public"))

const port = 5000;

server.listen(port ,  ()=> console.log("welcome to my server"));

