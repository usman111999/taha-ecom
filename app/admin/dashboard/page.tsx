"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  CheckCircle,
  Clock,
  AlertCircle,
  Wallet,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import ChatSupport from "@/components/ChatSupport";
import { useSession } from "next-auth/react";

interface DashboardStats {
  totalSellers: number;
  pendingVerifications: number;
  totalOrders: number;
  totalRevenue: number;
  pendingWalletRequests: number;
  withdrawalRequests: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalSellers: 0,
    pendingVerifications: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingWalletRequests: 0,
    withdrawalRequests: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const { data: session } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userId = (session?.user as any)?.id || "";
  const [activeTab, setActiveTab] = useState("dashboard");

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const response = await fetch("/api/admin/stats");
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = [
    {
      title: "Total Sellers",
      value: stats.totalSellers,
      icon: Users,
      color: "gradient-primary",
      description: "Registered sellers",
    },
    {
      title: "Pending Verifications",
      value: stats.pendingVerifications,
      icon: Clock,
      color: "gradient-warning",
      description: "Awaiting approval",
    },
    {
      title: "Withdrawal Requests",
      value: stats.withdrawalRequests,
      icon: AlertCircle,
      color: "gradient-warning",
      description: "Pending withdrawals",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "gradient-secondary",
      description: "All time orders",
    },
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue}`,
      icon: DollarSign,
      color: "gradient-success",
      description: "Platform earnings",
    },
    {
      title: "Funding Requests",
      value: stats.pendingWalletRequests,
      icon: TrendingUp,
      color: "gradient-danger",
      description: "Pending funding requests",
    },
  ];

  if (isLoading) {
    return (
      <DashboardLayout requiredRole="admin" title="Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      requiredRole="admin"
      title="Admin Dashboard"
      sidebarProps={{
        activeTab,
        onSelectTab: setActiveTab,
      }}
    >
      {activeTab === "dashboard" && (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {statCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="card p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">
                      {card.title}
                    </p>
                    <p className="text-2xl font-bold text-foreground mb-1">
                      {card.value}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {card.description}
                    </p>
                  </div>
                  <div
                    className={`w-12 h-12 rounded-lg ${card.color} flex items-center justify-center`}
                  >
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="card p-6 mb-8"
          >
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <button className="flex items-center p-4 rounded-lg bg-sidebar-hover hover:bg-accent transition-colors">
                <Package className="w-5 h-5 text-primary mr-3" />
                <span className="text-foreground">Add Product</span>
              </button>
              <button className="flex items-center p-4 rounded-lg bg-sidebar-hover hover:bg-accent transition-colors">
                <Users className="w-5 h-5 text-primary mr-3" />
                <span className="text-foreground">Verify Sellers</span>
              </button>
              <button className="flex items-center p-4 rounded-lg bg-sidebar-hover hover:bg-accent transition-colors">
                <ShoppingCart className="w-5 h-5 text-primary mr-3" />
                <span className="text-foreground">View Orders</span>
              </button>
              <button className="flex items-center p-4 rounded-lg bg-sidebar-hover hover:bg-accent transition-colors">
                <Wallet className="w-5 h-5 text-primary mr-3" />
                <span className="text-foreground">Funding Requests</span>
              </button>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.8 }}
            className="card p-6"
          >
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-center p-3 rounded-lg bg-sidebar-hover">
                <div className="w-2 h-2 bg-success rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    New seller registration
                  </p>
                  <p className="text-xs text-muted-foreground">2 minutes ago</p>
                </div>
                <CheckCircle className="w-4 h-4 text-success" />
              </div>
              <div className="flex items-center p-3 rounded-lg bg-sidebar-hover">
                <div className="w-2 h-2 bg-warning rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    Pending verification request
                  </p>
                  <p className="text-xs text-muted-foreground">
                    15 minutes ago
                  </p>
                </div>
                <Clock className="w-4 h-4 text-warning" />
              </div>
              <div className="flex items-center p-3 rounded-lg bg-sidebar-hover">
                <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">New order received</p>
                  <p className="text-xs text-muted-foreground">1 hour ago</p>
                </div>
                <ShoppingCart className="w-4 h-4 text-primary" />
              </div>
              <div className="flex items-center p-3 rounded-lg bg-sidebar-hover">
                <div className="w-2 h-2 bg-danger rounded-full mr-3"></div>
                <div className="flex-1">
                  <p className="text-sm text-foreground">
                    Wallet withdrawal request
                  </p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
                <AlertCircle className="w-4 h-4 text-danger" />
              </div>
            </div>
          </motion.div>
        </>
      )}
      {activeTab === "chat" && (
        <div className="flex justify-center">
          <ChatSupport userId={userId} role="admin" />
        </div>
      )}
    </DashboardLayout>
  );
}
