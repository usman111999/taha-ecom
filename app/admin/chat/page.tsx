"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { io, Socket } from "socket.io-client";
import ChatSupport from "@/components/ChatSupport";
import DashboardLayout from "@/components/DashboardLayout";

interface Seller {
  _id: string;
  email: string;
  storeName?: string;
}

interface UnseenCount {
  sellerId: string;
  count: number;
}

interface Message {
  senderId: string;
  senderRole: string;
  receiverId: string;
  message: string;
  createdAt: string;
}

export default function AdminChatPage() {
  const { data: session } = useSession();
  const [sessions, setSessions] = useState<Seller[]>([]);
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  const [unseenCounts, setUnseenCounts] = useState<UnseenCount[]>([]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const adminId = (session?.user as any)?.id || "admin";

  // Fetch unseen message counts
  const fetchUnseenCounts = useCallback(async () => {
    if (!adminId) return;

    try {
      const response = await fetch(
        `/api/admin/unseen-messages?adminId=${adminId}`
      );
      if (response.ok) {
        const data = await response.json();
        setUnseenCounts(data);
      }
    } catch (error) {
      console.error("Failed to fetch unseen counts:", error);
    }
  }, [adminId]);

  // Initialize socket connection for real-time updates
  useEffect(() => {
    let s: Socket | null = null;

    const initializeSocket = async () => {
      try {
        await fetch("/api/support-socket");
        s = io({
          path: "/api/support-socket",
          transports: ["websocket", "polling"],
          timeout: 20000,
          forceNew: true,
        });

        s.on("connect", () => {
          console.log("Admin chat connected to socket server");
          s!.emit("join", { userId: adminId, role: "admin" });
        });

        s.on("support-message", (msg: Message) => {
          console.log("Admin chat received message:", msg);

          // If this is a new seller message (not from the currently viewed seller)
          if (
            msg.senderRole === "seller" &&
            msg.senderId !== selectedSeller?._id
          ) {
            console.log(
              "New message from different seller, updating unseen count"
            );

            // Update unseen counts immediately
            setUnseenCounts((prev) => {
              const existingCount = prev.find(
                (count) => count.sellerId === msg.senderId
              );

              if (existingCount) {
                // Increment existing count
                return prev.map((count) =>
                  count.sellerId === msg.senderId
                    ? { ...count, count: count.count + 1 }
                    : count
                );
              } else {
                // Add new count
                return [...prev, { sellerId: msg.senderId, count: 1 }];
              }
            });
          }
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
      if (s) {
        s.disconnect();
      }
    };
  }, [adminId, selectedSeller?._id]);

  // Fetch sessions
  useEffect(() => {
    fetch("/api/support-messages/sessions")
      .then((res) => res.json())
      .then((data) => {
        setSessions(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to fetch sessions:", error);
        setLoading(false);
      });
  }, []);

  // Fetch unseen message counts on mount and periodically
  useEffect(() => {
    fetchUnseenCounts();

    // Poll for unseen counts every 30 seconds
    const interval = setInterval(fetchUnseenCounts, 30000);

    return () => clearInterval(interval);
  }, [fetchUnseenCounts]);

  // Mark messages as seen when selecting a seller
  const handleSellerSelect = async (seller: Seller) => {
    setSelectedSeller(seller);

    // Immediately remove badge from UI
    setUnseenCounts((prev) =>
      prev.filter((count) => count.sellerId !== seller._id)
    );

    // Mark messages as seen for this seller
    try {
      await fetch("/api/admin/unseen-messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sellerId: seller._id,
          adminId: adminId,
        }),
      });
      console.log(`Messages marked as seen for seller: ${seller._id}`);

      // Update sidebar badge by fetching total unseen count
      try {
        const response = await fetch(
          `/api/admin/total-unseen-messages?adminId=${adminId}`
        );
        if (response.ok) {
          const data = await response.json();
          const updatedCount = data.totalUnseenCount || 0;

          // Dispatch custom event to update sidebar badge
          const event = new CustomEvent("updateSupportBadge", {
            detail: { count: updatedCount },
          });
          window.dispatchEvent(event);
        }
      } catch (error) {
        console.error("Failed to fetch updated total unseen count:", error);
      }
    } catch (error) {
      console.error("Failed to mark messages as seen:", error);
      // Revert local state if server request failed
      fetchUnseenCounts();
    }
  };

  return (
    <DashboardLayout requiredRole="admin" title="Support Chat" noPadding>
      <div className="flex h-full bg-background rounded-lg shadow-lg overflow-hidden">
        {/* Seller List */}
        <div className="w-72 border-r bg-sidebar p-4 overflow-y-auto">
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            Seller Chats
          </h2>
          {loading ? (
            <div className="text-muted-foreground">Loading...</div>
          ) : sessions.length === 0 ? (
            <div className="text-muted-foreground">No seller chats yet.</div>
          ) : (
            <ul>
              {sessions.map((seller) => {
                const unseenCount = unseenCounts.find(
                  (count) => count.sellerId === seller._id
                );
                return (
                  <li
                    key={seller._id}
                    className={`p-3 rounded-lg cursor-pointer mb-2 transition-colors border border-transparent ${
                      selectedSeller?._id === seller._id
                        ? "bg-primary text-white border-primary"
                        : "hover:bg-accent hover:border-accent"
                    }`}
                    onClick={() => handleSellerSelect(seller)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold truncate">
                          {seller.storeName || seller.email}
                        </div>
                        <div className="text-xs text-muted-foreground truncate">
                          {seller.email}
                        </div>
                      </div>
                      {unseenCount && unseenCount.count > 0 && (
                        <div className="ml-2 flex-shrink-0">
                          <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                            {unseenCount.count > 99 ? "99+" : unseenCount.count}
                          </span>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
        {/* Chat Window */}
        <div className="flex-1 bg-background">
          {selectedSeller ? (
            <div className="w-full h-full">
              <ChatSupport
                key={`admin-chat-${selectedSeller._id}`} // Force re-mount when seller changes
                userId={adminId}
                role="admin"
                receiverId={selectedSeller._id}
                onMessagesSeen={() => {
                  // This will be called when messages are marked as seen via socket
                  // No need to update local state here as it's handled in handleSellerSelect
                }}
              />
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground text-lg text-center">
              Select a seller to view and respond to chat.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
