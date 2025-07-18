"use client";

import { useState, useEffect, useRef } from "react";
import { useSession } from "next-auth/react";
import { Upload, X, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { validateImageFile } from "@/lib/image-utils";

interface Message {
  _id: string;
  senderId: string;
  senderRole: string;
  receiverId: string;
  message: string;
  image?: string; // Base64 encoded image
  createdAt: string;
}

interface ChatSupportProps {
  receiverId?: string; // For admin to specify which seller to chat with
  onMessageSent?: () => void; // Callback when message is sent (for admin)
}

interface ExtendedUser {
  id: string;
  role: string;
  name?: string | null;
  email?: string | null;
  image?: string | null;
}

export default function ChatSupport({
  receiverId,
  onMessageSent,
}: ChatSupportProps) {
  const { data: session } = useSession();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [imageModal, setImageModal] = useState<{
    isOpen: boolean;
    imageUrl: string | null;
  }>({
    isOpen: false,
    imageUrl: null,
  });
  const [imageZoom, setImageZoom] = useState(1);
  const [imageRotation, setImageRotation] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const userId = (session?.user as ExtendedUser)?.id;
  const role = (session?.user as ExtendedUser)?.role;

  useEffect(() => {
    if (userId && role) {
      fetchMessages();
      // Poll for new messages every 3 seconds
      const interval = setInterval(fetchMessages, 3000);
      return () => clearInterval(interval);
    }
  }, [userId, role, receiverId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    if (!userId || !role) return;

    try {
      const sellerId = role === "seller" ? userId : receiverId;
      if (!sellerId) return;

      const response = await fetch(`/api/chat?sellerId=${sellerId}`);
      if (response.ok) {
        const data = await response.json();
        setMessages(data);
        console.log(`Loaded ${data.length} messages for seller ${sellerId}`);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        alert(validation.error);
        return;
      }

      setSelectedImage(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeSelectedImage = () => {
    setSelectedImage(null);
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
      setImagePreview(null);
    }
  };

  const openImageModal = (imageUrl: string) => {
    setImageModal({ isOpen: true, imageUrl });
    setImageZoom(1);
    setImageRotation(0);
  };

  const closeImageModal = () => {
    setImageModal({ isOpen: false, imageUrl: null });
    setImageZoom(1);
    setImageRotation(0);
  };

  const handleZoomIn = () => {
    setImageZoom((prev) => Math.min(prev + 0.25, 4));
  };

  const handleZoomOut = () => {
    setImageZoom((prev) => Math.max(prev - 0.25, 0.25));
  };

  const handleResetZoom = () => {
    setImageZoom(1);
    setImageRotation(0);
  };

  const handleRotate = () => {
    setImageRotation((prev) => (prev + 90) % 360);
  };

  // Keyboard shortcuts for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!imageModal.isOpen) return;

      switch (e.key) {
        case "Escape":
          closeImageModal();
          break;
        case "+":
        case "=":
          e.preventDefault();
          handleZoomIn();
          break;
        case "-":
          e.preventDefault();
          handleZoomOut();
          break;
        case "0":
          e.preventDefault();
          handleResetZoom();
          break;
        case "r":
          e.preventDefault();
          handleRotate();
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [imageModal.isOpen]);

  const sendMessage = async () => {
    if (!input.trim() && !selectedImage) return;
    if (!userId || !role) {
      console.error("User not authenticated");
      return;
    }

    setIsUploading(true);

    try {
      let imageBase64: string | undefined;

      if (selectedImage) {
        // Convert image to base64
        const reader = new FileReader();
        const imagePromise = new Promise<string>((resolve, reject) => {
          reader.onload = (e) => {
            const base64 = e.target?.result as string;
            resolve(base64);
          };
          reader.onerror = () => reject(new Error("Failed to read image file"));
        });
        reader.readAsDataURL(selectedImage);
        imageBase64 = await imagePromise;
        console.log("Image converted to base64, length:", imageBase64.length);
      }

      const messageData = {
        senderId: userId,
        senderRole: role,
        receiverId: role === "admin" && receiverId ? receiverId : "admin",
        message: input.trim() || (imageBase64 ? "[Image]" : ""),
        image: imageBase64,
      };

      console.log("Sending message:", {
        ...messageData,
        image: imageBase64
          ? `[BASE64_IMAGE_${imageBase64.length}_chars]`
          : undefined,
      });

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(messageData),
      });

      if (response.ok) {
        const result = await response.json();
        console.log("Message sent successfully:", result.messageId);

        // Add to local state immediately
        setMessages((prev) => [...prev, result.message]);
        setInput("");
        removeSelectedImage();

        // Call onMessageSent callback if provided (for admin)
        if (onMessageSent) {
          onMessageSent();
        }
      } else {
        console.error("Failed to send message");
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gray-900">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`flex ${
              msg.senderId === userId ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`rounded-lg px-3 py-2 max-w-md break-words shadow text-sm ${
                msg.senderId === userId
                  ? "bg-blue-600 text-white"
                  : "bg-gray-800 text-gray-200"
              }`}
            >
              {msg.image && (
                <div className="mb-2">
                  <img
                    src={msg.image}
                    alt="Chat image"
                    className="max-w-full max-h-64 rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                    onClick={() => openImageModal(msg.image!)}
                  />
                </div>
              )}
              {msg.message && msg.message !== "[Image]" && (
                <div className="break-words">{msg.message}</div>
              )}
              <div className="text-[10px] text-right text-gray-400 mt-1">
                {msg.senderRole === role ? "You" : msg.senderRole} ·{" "}
                {new Date(msg.createdAt).toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex-shrink-0 p-4 border-t border-gray-800 bg-gray-800">
        {/* Image Preview */}
        {imagePreview && (
          <div className="mb-3 relative inline-block">
            <img
              src={imagePreview}
              alt="Preview"
              className="max-h-20 max-w-32 rounded-lg"
            />
            <button
              onClick={removeSelectedImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-3 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isUploading}
          />

          {/* Image Upload Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="px-3 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 disabled:opacity-50"
            title="Attach image"
          >
            <Upload className="w-4 h-4" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageSelect}
            className="hidden"
          />

          <button
            onClick={sendMessage}
            disabled={isUploading || (!input.trim() && !selectedImage)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {isUploading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>

      {/* Image Modal */}
      {imageModal.isOpen && imageModal.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={closeImageModal}
        >
          <div
            className="relative max-w-6xl max-h-[95vh] bg-gray-900 rounded-lg shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
              <h3 className="text-white font-medium">Image Preview</h3>
              <div className="flex items-center space-x-2">
                {/* Zoom Controls */}
                <button
                  onClick={handleZoomOut}
                  className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-white text-sm min-w-[60px] text-center">
                  {Math.round(imageZoom * 100)}%
                </span>
                <button
                  onClick={handleZoomIn}
                  className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  title="Reset (0)"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleRotate}
                  className="p-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
                  title="Rotate (R)"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={closeImageModal}
                  className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Image Container */}
            <div className="flex-1 overflow-auto p-4">
              <div className="flex items-center justify-center min-h-[400px]">
                <img
                  src={imageModal.imageUrl}
                  alt="Full size image"
                  className="max-w-full max-h-full object-contain transition-transform duration-200"
                  style={{
                    transform: `scale(${imageZoom}) rotate(${imageRotation}deg)`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
