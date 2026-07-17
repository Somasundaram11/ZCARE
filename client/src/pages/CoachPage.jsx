import { useState, useEffect, useRef } from "react";
import { C } from "../utils/tokens";
import Card from "../components/Card";
import Btn from "../components/Btn";
import api from "../utils/api";

export default function CoachPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);

  // Demo response removed; real AI responses are fetched from the backend via the /chat endpoint.

  useEffect(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || sending) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await api.post("/chat", { message: input });
      const aiResponse = { role: "ai", text: res.data.reply };
      setMessages((prev) => [...prev, aiResponse]);
    } catch (err) {
      console.error("Chat error:", err);
      const errMsg = { role: "ai", text: "Sorry, I couldn't get a response. Please try again." };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setSending(false);
    }
  };

  const clearChat = async () => {
    if (confirm("Are you sure you want to clear your chat history?")) {
      setMessages([]);
    }
  };

  if (loading) {
    return <div style={{ textAlign: "center", padding: "40px" }}>Loading chat...</div>;
  }

  return (
    <div style={{ height: "calc(100vh - 120px)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h1 style={{ fontSize: "28px", fontWeight: 700, color: C.ink, margin: "0 0 4px" }}>AI Wellness Coach 🤖</h1>
          <p style={{ color: C.muted, fontSize: "15px", margin: 0 }}>Get personalized, empathetic advice</p>
        </div>
        {messages.length > 0 && (
          <Btn variant="ghost" onClick={clearChat} style={{ color: C.danger }}>Clear History</Btn>
        )}
      </div>

      <Card style={{ flex: 1, display: "flex", flexDirection: "column", padding: 0, overflow: "hidden" }}>
        {/* Messages Area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "20px", background: `linear-gradient(180deg, ${C.white} 0%, ${C.sageL}20 100%)` }}>
          {messages.length === 0 ? (
            <div style={{ margin: "auto", textAlign: "center", maxWidth: "400px" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>👋</div>
              <h3 style={{ fontSize: "18px", color: C.ink, marginBottom: "8px" }}>Hi, I'm your AI wellness coach!</h3>
              <p style={{ color: C.muted, fontSize: "14px", lineHeight: 1.6 }}>I can help you manage stress, improve sleep, or just listen. What's on your mind today?</p>
            </div>
          ) : (
            messages.map((msg, i) => {
              const isAi = msg.role === "ai";
              return (
                <div key={i} style={{ display: "flex", gap: "12px", alignSelf: isAi ? "flex-start" : "flex-end", maxWidth: "80%" }}>
                  {isAi && (
                    <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: `linear-gradient(135deg, ${C.sage}, ${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0, marginTop: "4px" }}>
                      🤖
                    </div>
                  )}
                  <div style={{ background: isAi ? C.white : C.sage, color: isAi ? C.charcoal : C.white, padding: "16px", borderRadius: "16px", borderTopLeftRadius: isAi ? 0 : "16px", borderTopRightRadius: isAi ? "16px" : 0, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", border: isAi ? `1px solid ${C.parchment}` : "none", fontSize: "14px", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>
                    {msg.text}
                  </div>
                </div>
              );
            })
          )}
          {sending && (
             <div style={{ display: "flex", gap: "12px", alignSelf: "flex-start", maxWidth: "80%" }}>
               <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: `linear-gradient(135deg, ${C.sage}, ${C.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0, marginTop: "4px" }}>
                 🤖
               </div>
               <div style={{ background: C.white, color: C.muted, padding: "16px", borderRadius: "16px", borderTopLeftRadius: 0, border: `1px solid ${C.parchment}`, fontSize: "14px", display: "flex", gap: "6px", alignItems: "center" }}>
                 <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.muted, animation: "pulse 1s infinite" }} />
                 <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.muted, animation: "pulse 1s infinite 0.2s" }} />
                 <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: C.muted, animation: "pulse 1s infinite 0.4s" }} />
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} style={{ padding: "20px", borderTop: `1px solid ${C.parchment}`, display: "flex", gap: "12px", background: C.white }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={sending}
            style={{ flex: 1, padding: "14px 20px", fontSize: "15px", fontFamily: "Inter, sans-serif", border: `1px solid ${C.parchment}`, borderRadius: "24px", outline: "none", background: C.cream, color: C.charcoal }}
          />
          <Btn type="submit" disabled={!input.trim() || sending} style={{ borderRadius: "24px", padding: "14px 24px" }}>
            Send
          </Btn>
        </form>
      </Card>
    </div>
  );
}
