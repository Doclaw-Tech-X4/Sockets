import React, { useEffect, useState } from 'react';
import ScrollToBottom from "react-scroll-to-bottom";
// the "socket, username, and the room help us to keep the track in realtime that the user is currently paticipating on"
function Chat({socket, username, room}) {
    //tying to send a message to someone in our room by keepinhg track
    const [currentMessage,setCurrentMessage] = useState("");

    // state to represent the list of messages comming into your chat
    const [messageList,setMessageList] = useState([]);


    //creating the function that will be called when you click at the button
    const sendMessage = async () =>{
        if (currentMessage !=="") {
            //Displaying all that the message should hold as it is used in Whatsapp
            const messageData = {
                room: room,
                author: username,
                message: currentMessage,
                time: new Date(Date.now()).getHours()+
                ":"+
                new Date(Date.now()).getMinutes(),
            };

            await socket.emit("send_message", messageData);
            //allowing us also to see the message that weve just sent to another person
            setMessageList((list) => [...list, messageData]);

            //this clears the chat box for u to type a new message
            setCurrentMessage(""); // its setting the string to empty
            

        };
    };

   //  the useeffect here listens everytime it receives any message from the front end 
   useEffect( ()=>{
    //listening to an event
    socket.on("receive_message",(messageData) =>{
        //now to display the messages in the chat window
        setMessageList((list) => [...list, messageData]);
    });

   }, [socket]);
    return (
        <div className="chat-window">
          
            <div className = "chat-header">
                <p>Live Chat</p>
            </div>
            <div className = "chat-body">
                <ScrollToBottom className = "message-container">
                    {messageList.map((messageContent)=>{
                    return <div 
                                className = "message"
                                id = {username === messageContent.author ? "you" : "other"}> 
                        
                        <div>
                            <div className = "message-content">
                                <p>{messageContent.message}</p>
                            </div>
                            <div className = "message-meta">
                                <p id = "time">{messageContent.time}</p>

                                <p id = "author">{messageContent.author}</p>
                            </div>
                        </div>
                    
                    </div>

                })}
                </ScrollToBottom>
            </div>
            <div className = "chat-footer">
               
                <input 
                    type= "text" 
                    value = {currentMessage}
                    placeholder = "Hey...." 
                    onChange={(event) =>{
                    setCurrentMessage(event.target.value);
                    }}
                    onKeyPress = {(event) => {
                        event.key === "Enter" && sendMessage();
                    }}
                />
                <button onClick={sendMessage}>&#9658;</button>
            </div>
        </div>
    )
}

export default Chat;