"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";

interface Message {
  senderId: string;
  senderRole: string;
  receiverId: string;
  message: string;
  createdAt: string;
}

interface ChatSupportProps {
  userId: string;
  role: "seller" | "admin";
  receiverId?: string; // For admin, the sellerId to chat with
  onMessagesSeen?: () => void; // Callback when messages are marked as seen
}

export default function ChatSupport({
  userId,
  role,
  receiverId,
  onMessagesSeen,
}: ChatSupportProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [socket, setSocket] = useState<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasMarkedAsSeen = useRef(false);

  useEffect(() => {
    let s: Socket | null = null;

    const initializeSocket = async () => {
      try {
        // First, initialize the socket server by making a GET request
        await fetch("/api/support-socket");

        // Always use the options object, never a string!
        s = io({
          path: "/api/support-socket",
          transports: ["websocket", "polling"],
          timeout: 20000,
          forceNew: true,
        });
        setSocket(s);

        s.on("connect", () => {
          console.log("Connected to socket server");
          s!.emit("join", { userId, role });

          // Mark messages as seen if admin is viewing this chat and socket is now connected
          if (role === "admin" && receiverId && !hasMarkedAsSeen.current) {
            s!.emit("mark-messages-seen", { sellerId: receiverId });
            hasMarkedAsSeen.current = true;
            onMessagesSeen?.();
          }
        });

        s.on("support-message", (msg: Message) => {
          console.log("Received message:", msg);

          // Filter messages based on the current chat context
          const shouldShowMessage = (() => {
            if (role === "seller") {
              // For sellers, show messages where they are sender or receiver (admin)
              return (
                msg.senderId === userId ||
                (msg.senderRole === "admin" && msg.receiverId === userId)
              );
            } else if (role === "admin") {
              // For admin, show messages only for the currently selected seller
              if (!receiverId) return false;
              return (
                (msg.senderId === receiverId && msg.senderRole === "seller") ||
                (msg.senderRole === "admin" && msg.receiverId === receiverId)
              );
            }
            return false;
          })();

          if (!shouldShowMessage) {
            console.log(
              "Message filtered out - not for current chat context:",
              {
                msg,
                currentUserId: userId,
                currentRole: role,
                currentReceiverId: receiverId,
              }
            );
            return;
          }

          // Mark message as seen if admin is currently viewing this chat
          if (
            role === "admin" &&
            msg.senderRole === "seller" &&
            msg.senderId === receiverId &&
            socket &&
            !hasMarkedAsSeen.current
          ) {
            socket.emit("mark-messages-seen", { sellerId: msg.senderId });
            hasMarkedAsSeen.current = true;
            // Notify parent component that messages were marked as seen
            onMessagesSeen?.();
          }

          // Mark admin message as seen if seller is currently viewing this chat
          if (
            role === "seller" &&
            msg.senderRole === "admin" &&
            msg.receiverId === userId &&
            socket &&
            !hasMarkedAsSeen.current
          ) {
            socket.emit("mark-messages-seen-by-seller", { sellerId: userId });
            hasMarkedAsSeen.current = true;
            // Notify parent component that messages were marked as seen
            onMessagesSeen?.();
          }

          setMessages((prev) => {
            // Check if message already exists to prevent duplicates
            const messageExists = prev.some(
              (existingMsg) =>
                existingMsg.senderId === msg.senderId &&
                existingMsg.message === msg.message &&
                existingMsg.createdAt === msg.createdAt
            );

            if (messageExists) {
              console.log("Message already exists, skipping duplicate");
              return prev;
            }

            return [...prev, msg];
          });
        });

        s.on("connect_error", (error) => {
          console.error("Socket connection error:", error);
        });

        s.on("disconnect", () => {
          console.log("Disconnected from socket server");
        });
      } catch (error) {
        console.error("Failed to initialize socket:", error);
      }
    };

    initializeSocket();

    return () => {
      if (s) s.disconnect();
    };
  }, [userId, role, receiverId, onMessagesSeen]);

  // Reset hasMarkedAsSeen when receiverId changes
  useEffect(() => {
    hasMarkedAsSeen.current = false;
  }, [receiverId]);

  useEffect(() => {
    const sellerIdToFetch = role === "seller" ? userId : receiverId;
    if (!sellerIdToFetch) return;

    console.log(
      `Loading chat history for ${role} with sellerId: ${sellerIdToFetch}`
    );

    // Load chat history
    fetch(`/api/support-messages/history?sellerId=${sellerIdToFetch}`)
      .then((res) => res.json())
      .then((data) => {
        console.log(`Loaded ${data?.length || 0} messages:`, data);
        // Sort messages by creation time to ensure proper order
        const sortedMessages = (data || []).sort(
          (a: Message, b: Message) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        );
        console.log(`Sorted ${sortedMessages.length} messages`);
        setMessages(sortedMessages);

        // Mark messages as seen if admin is viewing this chat
        if (
          role === "admin" &&
          socket &&
          receiverId &&
          !hasMarkedAsSeen.current
        ) {
          socket.emit("mark-messages-seen", { sellerId: receiverId });
          hasMarkedAsSeen.current = true;
          // Notify parent component that messages were marked as seen
          onMessagesSeen?.();
        }

        // Mark admin messages as seen if seller is viewing this chat
        if (role === "seller" && socket && userId && !hasMarkedAsSeen.current) {
          socket.emit("mark-messages-seen-by-seller", { sellerId: userId });
          hasMarkedAsSeen.current = true;
          // Notify parent component that messages were marked as seen
          onMessagesSeen?.();
        }
      })
      .catch((error) => {
        console.error("Failed to load chat history:", error);
      });
  }, [userId, role, receiverId, socket, onMessagesSeen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim()) return;
    if (!socket) {
      console.warn("Socket not ready");
      return;
    }
    if (!userId) {
      console.error("UserId is empty! Cannot send message.");
      return;
    }
    const msg: Message = {
      senderId: userId,
      senderRole: role,
      receiverId: role === "admin" && receiverId ? receiverId : "admin",
      message: input,
      createdAt: new Date().toISOString(),
    };
    console.log("Emitting support-message", msg);
    socket.emit("support-message", msg);
    // Add to local state immediately since sender won't receive it back
    setMessages((prev) => [...prev, msg]);
    setInput("");
  };

  return (
    <div className="flex flex-col w-full h-full overflow-hidden">
      <div className="flex-shrink-0 px-4 py-2 border-b border-gray-800 bg-gray-800 font-semibold text-gray-100">
        Support Chat
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-2 space-y-2 bg-gray-900 min-h-0">
        {messages.length === 0 && (
          <div className="text-center text-gray-500">No messages yet.</div>
        )}
        {messages.map((msg, idx) => (
          <div
            key={`${msg.senderId}-${msg.createdAt}-${idx}`}
            className={`flex ${
              msg.senderId === userId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`rounded-lg px-3 py-2 max-w-md break-words shadow text-sm ${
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
      <div className="flex-shrink-0 p-4 border-t border-gray-800 bg-gray-800">
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
