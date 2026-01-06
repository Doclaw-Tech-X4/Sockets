const express = require("express");
const app = express();
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
app.use(cors());
const server = http.createServer(app);


//instantiating the server 
const io = new Server(server, {
    cors: {
        //telling the server the url of the frontend
        origin:"http://localhost:3000",
        //methods to accept
        methods: ["GET","POST"]
    }
})

//calluing the io variable
//the connection event listens if someone has connected to the server
io.on("connection",(socket)=> {
    console.log(`User Connected ${socket.id}`); 

    //Event that determines when someone wants to join a room
    // "data" means these are the thing that are passed from the front end
    socket.on("join_room", (data) => {
        socket.join(data);
        //Dispalying which user joined the room
        console.log(`User with ID: ${socket.id} Joined room: ${data}`);
    });

    //creating an emit event for the message that has been sent
    socket.on("send_message", (data) =>{
        //emit and also specify the id
        socket.to(data.room).emit("receive_message", data);
    })

    //being able to disconnect
    socket.on("disconnect", () =>{
        console.log("User Disconnected", socket.id);
    });
});
 
server.listen(3001, ()=>{
    console.log("Sever Running");
})