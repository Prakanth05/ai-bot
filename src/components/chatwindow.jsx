
import { useState } from "react";
import Message from "./Message";

function ChatWindow({ messages, onSend }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    onSend(userMessage);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      );

      const data = await response.json();

      onSend(data.reply, "bot");
    } catch (error) {
      console.error(error);
      onSend("Server connection failed. Try again.", "bot");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-window">
      <h2>AI Assistant</h2>

      <div className="messages">
        {messages.map((msg, index) => (
          <Message key={index} message={msg} />
        ))}
        {loading && <p>AI is typing...</p>}
      </div>

      <div className="input-area">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask anything..."
          onKeyDown={(e) =>
            e.key === "Enter" && handleSend()
          }
        />
        <button onClick={handleSend} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;
