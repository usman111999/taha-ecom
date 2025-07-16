"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Clock, LogOut, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";

export default function SellerPendingPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (status === "loading") return;

    if (!session) {
      router.push("/auth/signin?role=seller");
      return;
    }

    const user = session.user as {
      role?: string;
      verificationStatus?: string;
      storeName?: string;
      email?: string;
    };

    if (user?.role !== "seller") {
      router.push("/auth/signin?role=seller");
      return;
    }

    if (user?.verificationStatus === "verified") {
      router.push("/seller/dashboard");
      return;
    }
  }, [session, status, router]);

  const checkVerificationStatus = async () => {
    setIsChecking(true);
    try {
      const response = await fetch("/api/seller/status");
      if (response.ok) {
        const data = await response.json();
        if (data.verificationStatus === "verified") {
          toast.success("Your account has been verified!");
          router.push("/seller/dashboard");
        } else if (data.verificationStatus === "rejected") {
          toast.error(
            `Account rejected: ${data.rejectionReason || "No reason provided"}`
          );
        } else {
          toast.success("Your account is still pending verification");
        }
      }
    } catch {
      toast.error("Failed to check status");
    } finally {
      setIsChecking(false);
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <DashboardLayout requiredRole="seller" title="Pending Verification">
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Clock className="w-12 h-12 text-yellow-600" />
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Account Pending Verification
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Thank you for registering! Your account is currently under review
              by our admin team. We&apos;ll notify you once your verification is
              complete.
            </p>

            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                What happens next?
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-blue-600">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Admin Review
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Our admin team will review your ID and store information
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-green-600">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Verification
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Once approved, you&apos;ll get access to your seller
                    dashboard
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-purple-600">
                      3
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    Start Selling
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Pick products and start earning commissions
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={checkVerificationStatus}
                disabled={isChecking}
                className="flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 mx-auto"
              >
                {isChecking ? (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                    Checking Status...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Check Verification Status
                  </>
                )}
              </button>

              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center justify-center px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 mx-auto"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Sign Out
              </button>
            </div>

            <div className="mt-8 text-sm text-gray-500">
              <p>
                Store:{" "}
                {(session?.user as { storeName?: string })?.storeName ?? "-"}
              </p>
              <p>
                Email: {(session?.user as { email?: string })?.email ?? "-"}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
