"use client";

import { useState } from "react";
import { Bot, Send, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; text: string };

export default function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Ask about Wahab's AI Fleet & FTE Copilot, stack, or freelance scope.",
    },
  ]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "No response received." },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Network error—try again in a moment." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {open ? (
        <div className="w-80 overflow-hidden rounded-2xl border border-violet-400/35 bg-[#110d1d] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <span className="flex items-center gap-2 text-xs font-semibold text-white">
              <Bot className="h-4 w-4 text-violet-300" /> Ask Wahab&apos;s AI
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 space-y-2.5 overflow-y-auto p-3 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 ${
                  m.role === "user"
                    ? "ml-6 bg-violet-600 text-white"
                    : "mr-6 border border-white/10 bg-[#090611] text-zinc-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-zinc-400">Thinking...</p>}
          </div>

          <form onSubmit={sendMessage} className="flex gap-2 border-t border-white/10 p-2.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects..."
              className="flex-1 rounded-lg border border-white/10 bg-[#07050c] px-3 py-1.5 text-xs text-white outline-none focus:border-violet-400"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-violet-500 px-3 py-1.5 text-white hover:bg-violet-400 disabled:opacity-50"
              aria-label="Send"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full bg-violet-500 px-4 py-3 text-xs font-semibold text-white shadow-lg transition hover:bg-violet-400"
        >
          <Bot className="h-4 w-4" /> Ask AI
        </button>
      )}
    </div>
  );
}