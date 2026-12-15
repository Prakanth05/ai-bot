
import ReactMarkdown from "react-markdown";

function Message({ message }) {
  return (
    <div className={`message ${message.sender}`}>
      <ReactMarkdown>
        {message.text}
      </ReactMarkdown>
    </div>
  );
}

export default Message;
