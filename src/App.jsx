/*import { useState } from "react";

export default function App() {
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! Say something." }]);
  const [input, setInput] = useState("");
  const send = () => input.trim() && (setMsgs([...msgs, { from: "me", text: input }, { from: "bot", text: input.includes("hi") ? "Hello!" : "You said: " + input }]), setInput(""));
  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      {msgs.map((m, i) => <p key={i} style={{ textAlign: m.from === "me" ? "right" : "left" }}><b>{m.from}:</b> {m.text}</p>)}
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} />
      <button onClick={send}>Send</button>
    </div>
  );
}*/
import { useState, useEffect, useRef } from "react";
import "./App.css";

// ---- Bot brain: simple keyword rules. Swap getReply for an API call later. ----
const RULES = [
  { match: /\b(hi|hello|hey|namaste)\b/i, reply: () => "Hello! I’m a kUtron chatbot. Ask me anything about myself, or try the suggestions below." },
  { match: /\b(your name|who are you)\b/i, reply: () => "I’m Bot, a tiny rule-based chatbot built with React hooks." },
  { match: /\b(time|clock)\b/i, reply: () => `It’s ${new Date().toLocaleTimeString()} right now.` },
  { match: /\b(date|day|today)\b/i, reply: () => `Today is ${new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.` },
  {
    match: /\b(joke|funny)\b/i,
    reply: () => {
      const jokes = [
        "Why do React developers never get lost? They always follow the right state.",
        "I would tell you a UDP joke, but you might not get it.",
        "Why was the component sad? It lost its props.",
      ];
      return jokes[Math.floor(Math.random() * jokes.length)];
    },
  },
  { match: /\b(react|hook|usestate|component)\b/i, reply: () => "React builds UIs from components. This bot uses useState for messages and input, and useEffect to scroll to the newest message." },
  { match: /\b(help|what can you do)\b/i, reply: () => "I can tell you the time, the date, a joke, or chat about React. Try “joke” or “what time is it?”" },
  { match: /\b(bye|goodbye|see you)\b/i, reply: () => "Goodbye! Come back any time." },
  { match: /\b(thanks|thank you)\b/i, reply: () => "You’re welcome!" },
];

function getReply(text) {
  const rule = RULES.find((r) => r.match.test(text));
  return rule ? rule.reply() : "I’m not sure how to answer that yet. Try asking for a joke, the time, or type “help”.";
}

const GREETING = { id: 0, from: "bot", text: "Hi there! How can I help you today?" };
const SUGGESTIONS = ["Tell me a joke", "What time is it?", "What is React?", "Help"];

export default function App() {
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  const nextId = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send(text) {
    const clean = text.trim();
    if (!clean || typing) return;

    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: clean }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", text: getReply(clean) }]);
      setTyping(false);
    }, 600 + Math.random() * 500);
  }

  return (
    <div className="chat">
      <header>
        <h1>
         Kutron bot
        </h1>
        <button className="clear" onClick={() => { setMessages([GREETING]); setTyping(false); }}>
          Clear
        </button>
      </header>

      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.from}`}>{m.text}</div>
        ))}
        {typing && (
          <div className="msg bot typing">
            <span /><span /><span />
          </div>
        )}
        <div ref={endRef} />
      </div>

      {messages.length <= 1 && (
        <div className="chips">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="chip" onClick={() => send(s)}>{s}</button>
          ))}
        </div>
      )}

      <div className="composer">
        <input
          value={input}
          placeholder="Type a message…"
          aria-label="Message"
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
        />
        <button onClick={() => send(input)} disabled={!input.trim() || typing}>Send</button>
      </div>
    </div>
  );
}