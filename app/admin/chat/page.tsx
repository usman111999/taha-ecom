"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import ChatSupport from "@/components/ChatSupport";
import DashboardLayout from "@/components/DashboardLayout";

interface Seller {
  _id: string;
  email: string;
  storeName?: string;
}

export default function AdminChatPage() {
  const { data: session } = useSession();
  const [sessions, setSessions] = useState<Seller[]>([]);
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [loading, setLoading] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const adminId = (session?.user as any)?.id || "admin";

  useEffect(() => {
    fetch("/api/support-messages/sessions")
      .then((res) => res.json())
      .then((data) => {
        setSessions(data);
        setLoading(false);
      });
  }, []);

  return (
    <DashboardLayout requiredRole="admin" title="Support Chat">
      <div className="flex h-[80vh] bg-background rounded-lg shadow-lg overflow-hidden">
        {/* Seller List */}
        <div className="w-72 border-r bg-sidebar p-4 overflow-y-auto sticky top-0 h-[80vh]">
          <h2 className="text-lg font-semibold mb-4 text-foreground">
            Seller Chats
          </h2>
          {loading ? (
            <div className="text-muted-foreground">Loading...</div>
          ) : sessions.length === 0 ? (
            <div className="text-muted-foreground">No seller chats yet.</div>
          ) : (
            <ul>
              {sessions.map((seller) => (
                <li
                  key={seller._id}
                  className={`p-3 rounded-lg cursor-pointer mb-2 transition-colors border border-transparent ${
                    selectedSeller?._id === seller._id
                      ? "bg-primary text-white border-primary"
                      : "hover:bg-accent hover:border-accent"
                  }`}
                  onClick={() => setSelectedSeller(seller)}
                >
                  <div className="font-semibold truncate">
                    {seller.storeName || seller.email}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {seller.email}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* Chat Window */}
        <div className="flex-1 flex flex-col items-center justify-center bg-background">
          {selectedSeller ? (
            <div className="w-full max-w-2xl h-full flex flex-col justify-center">
              <ChatSupport
                userId={adminId}
                role="admin"
                receiverId={selectedSeller._id}
              />
            </div>
          ) : (
            <div className="text-muted-foreground text-lg text-center">
              Select a seller to view and respond to chat.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
