"use client";

import { useState, useRef, useEffect } from "react";
import {
  ChatBubbleLeftRightIcon,
  XMarkIcon,
  MinusIcon,
  PaperAirplaneIcon,
} from "@heroicons/react/24/outline";

interface Message {
  id: number;
  sender: "user" | "concierge";
  text: string;
  time: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    sender: "concierge",
    text: "Hi there! Welcome to Green Haven Resort & Farmyard. How can we help you today?",
    time: "Just now",
  },
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen, isMinimized]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const userMsg: Message = {
      id: Date.now(),
      sender: "user",
      text: trimmed,
      time: now,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const replyMsg: Message = {
        id: Date.now() + 1,
        sender: "concierge",
        text: "Thanks for reaching out! Our concierge team has received your message and will reply shortly.",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, replyMsg]);
    }, 600);
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => {
          setIsOpen(true);
          setIsMinimized(false);
        }}
        className="fixed bottom-5 right-6 z-50 flex items-center gap-2.5 bg-[#06914e] text-white px-5 py-3 rounded-full shadow-lg hover:bg-[#04783f] transition-all cursor-pointer border border-white/10"
        aria-label="Message us?"
      >
        <span className="relative flex items-center justify-center">
          <ChatBubbleLeftRightIcon className="w-5 h-5" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#06914e]" />
        </span>
        <span className="text-sm font-medium tracking-wide">Message us?</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-0 right-6 z-50 w-[330px] bg-white rounded-t-xl shadow-2xl border border-[#12301f]/15 flex flex-col overflow-hidden">
      {/* Facebook-style chat header */}
      <div
        className="bg-[#06914e] text-white px-3.5 py-2.5 flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsMinimized((prev) => !prev)}
      >
        <div className="flex items-center gap-2.5">
          <div className="relative w-8 h-8 rounded-full bg-[#04783f] flex items-center justify-center text-xs font-serif font-semibold">
            GH
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#06914e]" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-tight">
              Green Haven Concierge
            </p>
            <p className="text-[11px] text-white/90 leading-tight">Active now</p>
          </div>
        </div>

        <div
          className="flex items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            aria-label={isMinimized ? "Expand chat" : "Minimize chat"}
          >
            <MinusIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Close chat"
          >
            <XMarkIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Message feed */}
          <div className="h-80 overflow-y-auto p-3.5 space-y-3 bg-[#FBF9F4]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#06914e] text-white rounded-br-sm"
                      : "bg-[#EAE6DC] text-[#12301f] rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#4f6d58] mt-1 px-1">
                  {msg.time}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={handleSend}
            className="p-2.5 bg-white border-t border-[#12301f]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Aa"
              className="flex-1 bg-[#F2EFE9] text-sm text-[#12301f] placeholder-[#4f6d58] px-3.5 py-2 rounded-full focus:outline-none focus:ring-1 focus:ring-[#06914e]"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="p-2 rounded-full text-[#06914e] hover:bg-[#F2EFE9] disabled:opacity-40 transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </button>
          </form>
        </>
      )}
    </div>
  );
}
