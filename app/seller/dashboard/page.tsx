"use client";

import { useState, useEffect, Suspense } from "react";
import { motion } from "framer-motion";
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  Clock,
  Eye,
  EyeOff,
  Wallet,
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import ChatSupport from "@/components/ChatSupport";
import { useSession } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";

interface SellerStats {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  totalEarnings: number;
  availableBalance: number;
  pendingBalance: number;
}

interface Order {
  _id: string;
  productId: {
    title: string;
    image: string;
  };
  quantity: number;
  totalAmount: number;
  commission: number;
  buyerName: string;
  status: string;
  createdAt: string;
}

function SellerDashboard() {
  const searchParams = useSearchParams();
  const initialTab = searchParams?.get("tab") || "dashboard";
  const [activeTab, setActiveTab] = useState(initialTab);
  const [stats, setStats] = useState<SellerStats>({
    totalProducts: 0,
    totalOrders: 0,
    pendingOrders: 0,
    totalEarnings: 0,
    availableBalance: 0,
    pendingBalance: 0,
  });
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showMaskedInfo, setShowMaskedInfo] = useState(false);
  const { data: session } = useSession();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const userId = (session?.user as any)?.id || "";

  useEffect(() => {
    setActiveTab(searchParams?.get("tab") || "dashboard");
  }, [searchParams]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsResponse, ordersResponse] = await Promise.all([
        fetch("/api/seller/stats"),
        fetch("/api/seller/orders"),
      ]);

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }

      if (ordersResponse.ok) {
        const ordersData = await ordersResponse.json();
        setOrders(ordersData);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const maskCustomerInfo = (name: string) => {
    if (!showMaskedInfo) {
      const parts = name.split(" ");
      return parts
        .map((part) => part.charAt(0) + "*".repeat(part.length - 1))
        .join(" ");
    }
    return name;
  };

  const getStatusChipStyle = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "on_the_way":
        return "bg-purple-100 text-purple-800";
      case "delivered":
        return "bg-green-100 text-green-800";
      default:
        return "bg-muted text-black";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "on_the_way":
        return "On The Way";
      case "pending":
        return "Pending";
      case "confirmed":
        return "Confirmed";
      case "delivered":
        return "Delivered";
      default:
        return status;
    }
  };

  const statCards = [
    {
      title: "My Products",
      value: stats.totalProducts,
      icon: Package,
      color: "gradient-success",
      description: "Active products",
    },
    {
      title: "Total Orders",
      value: stats.totalOrders,
      icon: ShoppingCart,
      color: "gradient-primary",
      description: "All time orders",
    },
    {
      title: "Pending Orders",
      value: stats.pendingOrders,
      icon: Clock,
      color: "gradient-warning",
      description: "Awaiting processing",
    },
    {
      title: "Total Earnings",
      value: `$${stats.totalEarnings}`,
      icon: DollarSign,
      color: "gradient-success",
      description: "Lifetime earnings",
    },
    {
      title: "Available Balance",
      value: `$${stats.availableBalance}`,
      icon: Wallet,
      color: "gradient-primary",
      description: "Ready to withdraw",
    },
    {
      title: "Pending Balance",
      value: `$${stats.pendingBalance}`,
      icon: TrendingUp,
      color: "gradient-warning",
      description: "Processing",
    },
  ];

  if (status === "loading" || isLoading) {
    return (
      <DashboardLayout requiredRole="seller" title="Dashboard">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole="seller" title="Seller Dashboard">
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

          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.6 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-foreground">
                Recent Orders
              </h2>
              <button
                onClick={() => setShowMaskedInfo(!showMaskedInfo)}
                className="flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {showMaskedInfo ? (
                  <>
                    <EyeOff className="w-4 h-4 mr-1" />
                    Hide Customer Info
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4 mr-1" />
                    Show Customer Info
                  </>
                )}
              </button>
            </div>

            <div className="table-container">
              <table className="w-full">
                <thead className="table-header">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Commission
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order._id} className="table-row">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <Image
                            src={order.productId.image}
                            alt={order.productId.title}
                            width={40}
                            height={40}
                            className="rounded-lg object-cover mr-3"
                          />
                          <div>
                            <div className="text-sm font-medium text-foreground">
                              {order.productId.title}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {maskCustomerInfo(order.buyerName)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        {order.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                        ${order.totalAmount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-success font-medium">
                        ${order.commission}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusChipStyle(
                            order.status
                          )}`}
                        >
                          {getStatusText(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {orders.length === 0 && (
              <div className="text-center py-8">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No orders yet</p>
              </div>
            )}
          </motion.div>
        </>
      )}
      {activeTab === "chat" && (
        <div className="flex justify-center">
          <ChatSupport userId={userId} role="seller" />
        </div>
      )}
    </DashboardLayout>
  );
}

export default function SellerDashboardWrapper() {
  return (
    <Suspense>
      <SellerDashboard />
    </Suspense>
  );
}
