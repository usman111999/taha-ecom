"use client";

import { useSession } from "next-auth/react";
import ChatSupport from "@/components/ChatSupport";
import DashboardLayout from "@/components/DashboardLayout";

export default function SellerChatPage() {
  const { data: session } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userId = (session?.user as any)?.id || "";

  return (
    <DashboardLayout requiredRole="seller" title="Support Chat" noPadding>
      <div className="w-full h-full">
        <ChatSupport userId={userId} role="seller" />
      </div>
    </DashboardLayout>
  );
}
