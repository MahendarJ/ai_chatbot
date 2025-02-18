// import { useState } from "react";
// import axios from "axios";

// const API_URL = "http://127.0.0.1:8000/api/chat/";

// const Chat = () => {
//   const [messages, setMessages] = useState([]);
//   const [userMessage, setUserMessage] = useState("");
//   const [isTyping, setIsTyping] = useState(false);

//   const handleSend = async () => {
//     if (!userMessage.trim()) return;

//     const newMessages = [...messages, { user: userMessage, bot: "Typing..." }];
//     setMessages(newMessages);
//     setUserMessage("");
//     setIsTyping(true);

//     try {
//       const response = await axios.post(API_URL, { message: userMessage }, { timeout: 10000 });
//       console.log(response,"response")
//       // 10s timeout
//       newMessages[newMessages.length - 1].bot = response.data.response;
//     } catch (error) {
//       newMessages[newMessages.length - 1].bot = "Error: Server did not respond.";
//     } finally {
//       setMessages([...newMessages]);
//       setIsTyping(false);
//     }
//   };

//   return (
//     <div className="chat-container">
//       <h2>Chatbot</h2>
//       <div className="messages">
//         {messages.map((msg, index) => (
//           <div key={index} className="message">
//             <p><strong>You:</strong> {msg.user}</p>
//             <p><strong>Bot:</strong> {msg.bot}</p>
//           </div>
//         ))}
//         {isTyping && <p><em>Bot is typing...</em></p>}
//       </div>
//       <input
//         type="text"
//         value={userMessage}
//         onChange={(e) => setUserMessage(e.target.value)}
//         placeholder="Type a message..."
//       />
//       <button onClick={handleSend}>Send</button>
//     </div>
//   );
// };

// export default Chat;


import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./Chat.css";


const API_URL = "http://127.0.0.1:8000/api/chat/";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [userMessage, setUserMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!userMessage.trim()) return;

    const newMessages = [...messages, { user: userMessage, bot: "Typing..." }];
    setMessages(newMessages);
    setUserMessage("");
    setIsTyping(true);

    try {
      const response = await axios.post(API_URL, { message: userMessage }, { timeout: 10000 });
      newMessages[newMessages.length - 1].bot = response.data.response;
    } catch (error) {
      newMessages[newMessages.length - 1].bot = "Error: Server did not respond.";
    } finally {
      setMessages([...newMessages]);
      setIsTyping(false);
    }
  };

  return (
    <div className={`chat-container ${darkMode ? "dark" : "light"}`}>
      <div className="chat-header">
        <h2>Chatbot</h2>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className="message">
            <p className="user"><strong>You:</strong> {msg.user}</p>
            <p className="bot"><strong>Bot:</strong> {msg.bot}</p>
          </div>
        ))}
        {isTyping && <p className="typing">Bot is typing...</p>}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
};

export default Chat;

