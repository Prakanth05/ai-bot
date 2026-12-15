
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import "./App.css";

function App() {
  const [messages, setMessages] = useState([]);

  const addMessage = (text, sender = "user") => {
    setMessages((prev) => [...prev, { text, sender }]);
  };

  return (
    <div className="app">
      <Sidebar />
      <ChatWindow
        messages={messages}
        onSend={addMessage}
      />
    </div>
  );
}

export default App;
