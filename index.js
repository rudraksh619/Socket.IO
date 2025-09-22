const express = require("express");
const {Server} = require("socket.io")
const http = require("http");


const PORT =  8000;

const app =  express();

const server = http.createServer(app);

// app.use(express.static("public/indeex.html"));

app.get("/" , (req,res)=>{
    res.sendFile(__dirname +  "/public/indeex.html")
})

// cerate the instamce of the server 

const io =  new Server(server);

io.on("connection" , (socket)=>{
    socket.on("frontendMessage" , (message)=> {
        console.log("backendMessage", message)
        io.emit("backendmessage" , message);
    })
})

server.listen(PORT , ()=> console.log("server is created"));


