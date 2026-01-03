"use client";
import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState<string[]>([]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input) return;
    setMessage([...message, `User: ${input}`, `AI: Echo "${input}"`]);
    setInput("");
  }

  return (
   <div className="max-w-xl mx-auto p-5">
    <h1 className="text-2xl font-bold mb-4">AI Chat</h1>
    <div className="border border-gray-300 rounded p-3 min-h-[200px] mb-3">
      {message.map((msg, idx) => (<p key={idx}>{msg}</p>))}
    </div>
    <div className="flex gap-2">
      <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 border border-gray-300 rounded p-2" placeholder="Type message..."/>
      <button onClick={handleSend} className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
    </div>
   </div>
  );
}
