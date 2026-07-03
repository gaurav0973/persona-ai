"use client";

import { useState } from "react";
import Link from "next/link";

export default function ChatInterface({ persona }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || loading) return;
    const userMessage = { role: "user", text: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, persona: persona.id }),
      });
      const data = await response.json();
      if (!response.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: data.message || "Something went wrong. Try again.",
            error: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.answer,
          videos: data.videos ?? [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Network error. Chai bana ke dubara try kro ☕",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col flex-1 w-full max-w-3xl mx-auto">
      <div className="flex-1 space-y-4 mb-6 min-h-[320px]">
        {messages.length === 0 && (
          <div className="chai-card p-8 text-center animate-fade-in-up">
            <span className="text-4xl">{persona.emoji}</span>
            <h2 className="text-xl font-semibold mt-4">
              Chat with {persona.name}
            </h2>
            <p className="text-chai-muted text-sm mt-2 max-w-md mx-auto">
              {persona.description}
            </p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-chai-orange text-black font-medium"
                  : msg.error
                    ? "chai-card border-red-500/30 text-red-300"
                    : "chai-card text-zinc-200"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>

              {msg.videos?.length > 0 && (
                <div className="mt-4 pt-3 border-t border-chai-border space-y-4">
                  <p className="text-xs text-chai-muted uppercase tracking-wide">
                    Recommended videos
                  </p>
                  {msg.videos.map((video) => (
                    <div key={video.videoId}>
                      <p className="text-xs text-zinc-300 mb-2">{video.title}</p>
                      <div className="aspect-video w-full rounded-lg overflow-hidden bg-black">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.videoId}`}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="chai-card px-4 py-3 text-sm text-chai-muted">
              <span className="inline-flex gap-1">
                <span className="animate-pulse">Thinking</span>
                <span className="animate-pulse delay-100">.</span>
                <span className="animate-pulse delay-200">.</span>
                <span className="animate-pulse delay-300">.</span>
              </span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="sticky bottom-0 pb-2">
        <div className="chai-card p-2 flex gap-2">
          <textarea
            rows={2}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
            placeholder={persona.placeholder}
            className="flex-1 bg-transparent resize-none outline-none px-3 py-2 text-sm placeholder:text-chai-muted"
          />
          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="chai-btn-primary px-5 py-2 text-sm self-end disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "..." : "Send"}
          </button>
        </div>
      </form>

      <Link
        href="/"
        className="text-chai-muted hover:text-white text-sm mt-4 inline-flex items-center gap-1 transition-colors"
      >
        ← Choose another persona
      </Link>
    </div>
  );
}
