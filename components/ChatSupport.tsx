"use client";

import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

interface Message {
  senderId: string;
  senderRole: "seller" | "admin";
  receiverId: string;
  message: string;
  createdAt: string;
}

interface ChatSupportProps {
  userId: string;
  role: "seller" | "admin";
  receiverId?: string; // For admin, the sellerId to chat with
}

export default function ChatSupport({
  userId,
  role,
  receiverId,
}: ChatSupportProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = io("/api/support-socket", {
      path: "/api/support-socket",
      transports: ["websocket"],
    });
    setSocket(s);
    s.emit("join", { userId, role });
    s.on("support-message", (msg: Message) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      s.disconnect();
    };
  }, [userId, role]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socket) return;
    const msg: Message = {
      senderId: userId,
      senderRole: role,
      receiverId: role === "admin" && receiverId ? receiverId : "admin",
      message: input,
      createdAt: new Date().toISOString(),
    };
    socket.emit("support-message", msg);
    setMessages((prev) => [...prev, msg]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-96 w-full max-w-md border border-gray-700 rounded-lg shadow-lg bg-gray-900">
      <div className="px-4 py-2 border-b border-gray-800 bg-gray-800 font-semibold text-gray-100">
        Support Chat
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-900">
        {messages.length === 0 && (
          <div className="text-center text-gray-500">No messages yet.</div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.senderId === userId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`rounded-lg px-3 py-2 max-w-xs break-words shadow text-sm ${
                msg.senderId === userId
                  ? "bg-primary text-white"
                  : "bg-gray-800 text-gray-200"
              }`}
            >
              {msg.message}
              <div className="text-[10px] text-right text-gray-400 mt-1">
                {msg.senderRole === role ? "You" : msg.senderRole} ·{" "}
                {new Date(msg.createdAt).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="flex items-center border-t border-gray-800 p-2 bg-gray-800">
        <input
          className="flex-1 px-3 py-2 border border-gray-700 rounded bg-gray-900 text-gray-100 focus:outline-none focus:ring focus:ring-primary/30"
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
        />
        <button
          className="ml-2 px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark transition"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}
