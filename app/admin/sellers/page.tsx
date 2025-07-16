"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Users,
  CheckCircle,
  XCircle,
  Eye,
  Clock,
  Search,
  Calendar,
  Mail,
  Store,
} from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";

interface Seller {
  _id: string;
  email: string;
  password?: string;
  plainPassword?: string;
  transactionPin?: string;
  storeName: string;
  idImage: string;
  verificationStatus: "pending" | "verified" | "rejected";
  rejectionReason?: string;
  createdAt: string;
}

export default function AdminSellersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sellers, setSellers] = useState<Seller[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSeller, setSelectedSeller] = useState<Seller | null>(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    if (status === "loading") return;

    if (!session || (session.user as { role?: string })?.role !== "admin") {
      router.push("/auth/signin?role=admin");
      return;
    }

    fetchSellers();
  }, [session, status, router]);

  const fetchSellers = async () => {
    try {
      const response = await fetch("/api/admin/sellers");
      if (response.ok) {
        const data = await response.json();
        setSellers(data);
      }
    } catch {
      console.error("Error fetching sellers");
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerification = async (
    sellerId: string,
    status: "verified" | "rejected"
  ) => {
    try {
      const response = await fetch(`/api/admin/sellers/${sellerId}/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status,
          rejectionReason: status === "rejected" ? rejectionReason : undefined,
        }),
      });

      if (response.ok) {
        toast.success(
          `Seller ${
            status === "verified" ? "verified" : "rejected"
          } successfully`
        );
        fetchSellers();
        setSelectedSeller(null);
        setRejectionReason("");
      } else {
        toast.error("Failed to update seller status");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-warning bg-warning/20";
      case "verified":
        return "text-success bg-success/20";
      case "rejected":
        return "text-destructive bg-destructive/20";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "verified":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getSellerStats = () => {
    const total = sellers.length;
    const pending = sellers.filter(
      (seller) => seller.verificationStatus === "pending"
    ).length;
    const verified = sellers.filter(
      (seller) => seller.verificationStatus === "verified"
    ).length;
    const rejected = sellers.filter(
      (seller) => seller.verificationStatus === "rejected"
    ).length;

    return { total, pending, verified, rejected };
  };

  const filteredSellers = sellers.filter((seller) => {
    const matchesSearch =
      seller.storeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      seller.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || seller.verificationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const stats = getSellerStats();

  if (status === "loading" || isLoading) {
    return (
      <DashboardLayout requiredRole="admin" title="Seller Management">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole="admin" title="Seller Management">
      {/* Seller Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        <div className="card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">
                Total Sellers
              </p>
              <p className="text-2xl font-bold text-foreground">
                {stats.total}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 gradient-warning rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">
                Pending
              </p>
              <p className="text-2xl font-bold text-foreground">
                {stats.pending}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 gradient-success rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">
                Verified
              </p>
              <p className="text-2xl font-bold text-foreground">
                {stats.verified}
              </p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="w-12 h-12 gradient-destructive rounded-lg flex items-center justify-center">
              <XCircle className="w-6 h-6 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-muted-foreground">
                Rejected
              </p>
              <p className="text-2xl font-bold text-foreground">
                {stats.rejected}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Filters */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search sellers by store name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input w-full pl-10 pr-4 py-2"
              />
            </div>
          </div>
          <div className="sm:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input w-full px-4 py-2"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="verified">Verified</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sellers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="card overflow-hidden">
          <div className="p-6 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">
              Seller Verification Requests
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-sidebar-hover">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Seller Info
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Registration Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredSellers.map((seller) => (
                  <tr
                    key={seller._id}
                    className="hover:bg-sidebar-hover transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                          <Store className="w-5 h-5 text-primary" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-foreground">
                            {seller.storeName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Store ID: {seller._id.slice(-8)}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 text-muted-foreground mr-2" />
                        <div>
                          <div className="text-sm font-medium text-foreground">
                            {seller.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(
                          seller.verificationStatus
                        )}`}
                      >
                        {getStatusIcon(seller.verificationStatus)}
                        <span className="ml-1 capitalize">
                          {seller.verificationStatus}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 text-muted-foreground mr-2" />
                        <div className="text-sm text-foreground">
                          {formatDate(seller.createdAt)}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setSelectedSeller(seller)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-primary/20 text-primary rounded-lg hover:bg-primary/30 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          View ID
                        </button>
                        {seller.verificationStatus === "pending" && (
                          <>
                            <button
                              onClick={() =>
                                handleVerification(seller._id, "verified")
                              }
                              className="flex items-center gap-2 px-3 py-1.5 bg-success/20 text-success rounded-lg hover:bg-success/30 transition-colors"
                            >
                              <CheckCircle className="w-4 h-4" />
                              Verify
                            </button>
                            <button
                              onClick={() => setSelectedSeller(seller)}
                              className="flex items-center gap-2 px-3 py-1.5 bg-destructive/20 text-destructive rounded-lg hover:bg-destructive/30 transition-colors"
                            >
                              <XCircle className="w-4 h-4" />
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredSellers.length === 0 && (
            <div className="text-center py-12">
              <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                No sellers found
              </h3>
              <p className="text-muted-foreground">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria"
                  : "Sellers will appear here once they register"}
              </p>
            </div>
          )}
        </div>
      </motion.div>

      {/* ID Verification Modal */}
      {selectedSeller && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-0 w-full max-w-2xl relative border border-gray-200/50 overflow-hidden"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedSeller(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all duration-200 z-10"
              title="Close"
            >
              <XCircle className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 px-8 py-8 border-b border-gray-200/50 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 to-purple-100/30"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Store className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Seller Details
                    </h2>
                    <p className="text-sm text-gray-600">
                      Complete seller information
                    </p>
                  </div>
                </div>
                <div className="text-sm text-gray-700 bg-white/60 rounded-lg px-3 py-2 inline-block">
                  <span className="font-medium">Store:</span>{" "}
                  {selectedSeller.storeName}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <Mail className="w-3 h-3" />
                    Email Address
                  </div>
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-xl px-4 py-3 border border-gray-200/50">
                    <div className="font-medium text-gray-900 break-all text-sm">
                      {selectedSeller.email}
                    </div>
                  </div>
                </div>

                {/* Store Name */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <Store className="w-3 h-3" />
                    Store Name
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100/50 rounded-xl px-4 py-3 border border-blue-200/50">
                    <div className="font-medium text-gray-900 text-sm">
                      {selectedSeller.storeName}
                    </div>
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <div className="w-3 h-3 bg-gradient-to-r from-pink-400 to-red-500 rounded-sm"></div>
                    Password
                  </div>
                  <div className="bg-gradient-to-r from-pink-50 to-red-50 rounded-xl px-4 py-3 border border-pink-200/50">
                    <div className="font-mono text-pink-700 text-sm break-all leading-relaxed">
                      {selectedSeller.plainPassword || (
                        <span className="italic text-gray-400">
                          Not available
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Transaction PIN */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-sm"></div>
                    Transaction PIN
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl px-4 py-3 border border-blue-200/50">
                    <div className="font-mono text-blue-700 text-sm break-all leading-relaxed tracking-widest">
                      {selectedSeller.transactionPin || (
                        <span className="italic text-gray-400">
                          Not available
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Verification Status */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <CheckCircle className="w-3 h-3" />
                    Verification Status
                  </div>
                  <div className="flex">
                    <span
                      className={`inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold shadow-sm ${
                        selectedSeller.verificationStatus === "verified"
                          ? "bg-green-100 text-green-700 border border-green-200"
                          : selectedSeller.verificationStatus === "rejected"
                          ? "bg-red-100 text-red-700 border border-red-200"
                          : "bg-yellow-100 text-yellow-700 border border-yellow-200"
                      }`}
                    >
                      {getStatusIcon(selectedSeller.verificationStatus)}
                      <span className="ml-2 capitalize">
                        {selectedSeller.verificationStatus}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Registration Date */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-600 uppercase tracking-wide">
                    <Calendar className="w-3 h-3" />
                    Registration Date
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl px-4 py-3 border border-green-200/50">
                    <div className="font-medium text-gray-900 text-sm">
                      {formatDate(selectedSeller.createdAt)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-200/50">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">
                    Seller ID: {selectedSeller._id.slice(-8)}
                  </div>
                  <button
                    onClick={() => setSelectedSeller(null)}
                    className="px-6 py-2 bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 rounded-xl font-medium transition-all duration-200 shadow-sm"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
}
