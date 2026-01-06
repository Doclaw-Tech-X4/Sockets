import './App.css';
import Chat from './Chats';
import io from 'socket.io-client';
import { useState } from "react";
// now connecting the client to the server
const socket = io.connect("http://localhost:3001");

function App() {
  const [username, setUsername]= useState("");
  const [room, setRoom]= useState("");
  // this is to only show the chat if u have joined the room
  const [showChat, setShowChat]= useState(false);


  //Making it possible to join a room whenever someone clicks at the button 
  const joinRoom = () =>{
    //Only Joins the room if the username and the room string is not
    if (username !=="" && room !=="" ) {
      //calling the term "data" used in the backend
      socket.emit("join_room", room);
      setShowChat(true);
      

    }
  }


  return (
    <div className="App">
      {!showChat ? (
        <div className="joinChatContainer"><h3>Join A Chat</h3>
          <input type= "text" 
              placeholder = "Lawrence...." 
              onChange={(event) =>{
              setUsername(event.target.value);
             }}
          />
          <input type="text" 
              placeholder = "Room ID....."
              onChange={(event) => {
              setRoom(event.target.value);
             }}
          />
          <button 
            onClick={joinRoom}>Join A Room</button>
        </div>
     )
  : (  
      <Chat socket = {socket} username = {username} room = {room}/>
  )};
    </div>
  );
}

export default App;
