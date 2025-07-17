"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import type { SidebarProps } from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
  requiredRole: "admin" | "seller";
  title?: string;
  sidebarProps?: Partial<SidebarProps>;
  noPadding?: boolean; // For chat pages that need full width
}

interface ExtendedUser {
  id: string;
  email: string;
  role: string;
  storeName?: string;
  verificationStatus?: string;
}

export default function DashboardLayout({
  children,
  requiredRole,
  title,
  sidebarProps = {},
  noPadding = false,
}: DashboardLayoutProps) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push(`/auth/signin?role=${requiredRole}`);
      return;
    }

    const user = session.user as ExtendedUser;
    if (user?.role !== requiredRole) {
      router.push(`/auth/signin?role=${requiredRole}`);
      return;
    }

    // Only check verification status for sellers
    if (requiredRole === "seller" && user?.verificationStatus === "pending") {
      router.push("/seller/pending");
      return;
    }

    if (requiredRole === "seller" && user?.verificationStatus === "rejected") {
      router.push("/seller/rejected");
      return;
    }

    setIsLoading(false);
  }, [session, status, router, requiredRole]);

  if (status === "loading" || isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        userRole={(session.user as ExtendedUser).role as "admin" | "seller"}
        userEmail={(session.user as ExtendedUser).email}
        storeName={(session.user as ExtendedUser).storeName}
        {...sidebarProps}
      />

      <div className={`ml-64 ${noPadding ? "h-screen" : "min-h-screen"}`}>
        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={`${noPadding ? "h-full" : "p-6"}`}
        >
          {title && !noPadding && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <h1 className="text-3xl font-bold text-foreground">{title}</h1>
              <div className="w-20 h-1 bg-gradient-primary rounded-full mt-2"></div>
            </motion.div>
          )}

          {children}
        </motion.main>
      </div>
    </div>
  );
}
