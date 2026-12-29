"use client";

import React, { useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function FloatingWidgets() {
  const [offerOpen, setOfferOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [offerEmail, setOfferEmail] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Muxa Concierge: Hello! How can I help you choose the right chair or bulk quote?",
    },
  ]);
  const { showToast } = useStore();

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setMessages((prev) => [
      ...prev,
      { from: "user", text: userMsg },
      {
        from: "bot",
        text: "Thanks for reaching out! Our ergonomic specialists recommend checking our Bestsellers or sharing your city & quantity for instant bulk pricing.",
      },
    ]);
  };

  return (
    <>
      {/* Right-edge Vertical Tab: SUBSCRIBE & GET OFFER */}
      <button
        type="button"
        onClick={() => setOfferOpen(true)}
        className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#232323] text-[#F5D8B1] border border-r-0 border-white/20 px-2 py-4 text-[10px] font-bold tracking-widest uppercase shadow-lg hover:bg-black transition-colors"
        style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
      >
        SUBSCRIBE &amp; GET OFFER
      </button>

      {/* Bottom-right Chat Launcher */}
      <div className="fixed bottom-16 sm:bottom-5 right-3 sm:right-5 z-40">
        {chatOpen ? (
          <div className="w-80 bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden">
            <div className="bg-[#232323] text-white px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E59A3B]" />
                <span className="text-xs font-bold tracking-wide">
                  Muxa Support
                </span>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                className="text-gray-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 h-56 overflow-y-auto space-y-2 bg-[#F8F8F8]">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`text-xs p-2.5 rounded-lg max-w-[85%] ${
                    m.from === "bot"
                      ? "bg-white text-[#232323] border border-gray-200"
                      : "bg-[#232323] text-white ml-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <form
              onSubmit={handleChatSend}
              className="p-2 border-t border-gray-200 flex gap-2 bg-white"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about chairs or bulk orders..."
                className="flex-1 text-xs px-2.5 py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#E59A3B] text-white p-2 rounded hover:bg-[#d4882a]"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setChatOpen(true)}
            className="flex items-center gap-2 bg-[#232323] hover:bg-black text-white px-4 py-3 rounded-full shadow-xl border border-white/15 transition-transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 text-[#E59A3B]" />
            <span className="hidden sm:inline text-xs font-semibold">
              Hello, How can I help you?
            </span>
          </button>
        )}
      </div>

      {/* Offer Modal */}
      {offerOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setOfferOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white p-6 rounded shadow-2xl relative text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOfferOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="inline-block bg-[#FADBB3] text-[#232323] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
              Exclusive Welcome Offer
            </span>
            <h3 className="text-xl font-bold text-[#232323]">
              Get Extra 10% OFF on Your First Muxa Chair
            </h3>
            <p className="text-xs text-gray-500 mt-1 mb-5">
              Enter your email to unlock coupon code{" "}
              <span className="font-bold text-[#232323]">MUXA10</span>.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setOfferEmail("");
                setOfferOpen(false);
                showToast("Coupon MUXA10 unlocked! Check your inbox.");
              }}
              className="space-y-3"
            >
              <input
                type="email"
                required
                value={offerEmail}
                onChange={(e) => setOfferEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <button
                type="submit"
                className="w-full bg-[#232323] hover:bg-black text-white py-2.5 text-xs font-bold uppercase tracking-wider"
              >
                Unlock Offer
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
