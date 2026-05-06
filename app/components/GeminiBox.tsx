"use client";
import { useState } from "react";

export default function GeminiBox() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(false); 

  const askGemini = async () => {
   
    if (loading || cooldown) return;
    if (!input.trim()) return;

    setLoading(true);
    setOutput("");

    try {
      const res = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

     
      if (res.status === 429) {
        setOutput("⏳ Too many requests. Please wait a few seconds.");
        setCooldown(true);

        setTimeout(() => setCooldown(false), 2000); // 2 sec cooldown
        return;
      }

      const data = await res.json();
      setOutput(data.result);

    } catch (err) {
      setOutput("Something went wrong.");
    }

   
    setCooldown(true);
    setTimeout(() => {
      setLoading(false);
      setCooldown(false);
    }, 1500);
  };

 
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      askGemini();
    }
  };

  return (
    <div className="w-full bg-neutral-900 border border-neutral-700 rounded-2xl p-4 shadow-lg space-y-4">
      
      <div className="flex items-center gap-2">
        <input
          className="flex-1 bg-transparent border border-neutral-600 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-white"
          placeholder="Ask Gemini something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button
          onClick={askGemini}
          disabled={loading || cooldown}
          className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition disabled:opacity-50"
        >
          {loading ? "Thinking..." : cooldown ? "Wait..." : "Send"}
        </button>
      </div>

      
      <div className="min-h-[60px] text-sm text-gray-300 bg-neutral-800 p-3 rounded-lg">
        {loading && <p className="animate-pulse">Thinking...</p>}
        {!loading && output && <p>{output}</p>}
        {!loading && !output && (
          <p className="text-gray-500">Response will appear here...</p>
        )}
      </div>
    </div>
  );
}