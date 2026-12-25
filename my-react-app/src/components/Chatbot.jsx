import { useState } from "react";
import { MessageCircle, X, Send, Bot, LoaderCircle } from "lucide-react";
import { askHospitalChatbot } from "../services/chatbot";
import { useTranslation } from "react-i18next";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! Welcome to ANA Hospital. How can I help you?",
    },
  ]);

  const { i18n } = useTranslation();

  const sendMessage = async (event) => {
    event.preventDefault();

    if (!question.trim() || loading) return;

    const currentQuestion = question.trim();

    setMessages((current) => [
      ...current,
      { role: "user", content: currentQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const answer = await askHospitalChatbot(
        currentQuestion,
        i18n.resolvedLanguage || "en"
      );

      setMessages((current) => [
        ...current,
        { role: "assistant", content: answer },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Chatbot service is not connected yet. Please contact the hospital reception for assistance.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot-widget">
      {open && (
        <section className="chat-window">
          <div className="chat-header">
            <div>
              <Bot size={22} />
              <span>
                <strong>ANA Assistant</strong>
                <small>Hospital information support</small>
              </span>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chatbot">
              <X />
            </button>
          </div>

          <div className="chat-messages">
            {messages.map((message, index) => (
              <div className={`chat-message ${message.role}`} key={index}>
                {message.content}
              </div>
            ))}
            {loading && (
              <div className="chat-message assistant">
                <LoaderCircle className="spin" size={17} /> Thinking...
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about hospital services..."
            />
            <button type="submit" disabled={loading || !question.trim()}>
              <Send size={18} />
            </button>
          </form>
          <p className="chat-disclaimer">
            For emergencies or medical advice, contact hospital staff.
          </p>
        </section>
      )}

      <button
        className="chat-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Open hospital chatbot"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}