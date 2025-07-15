"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Wallet,
  Store,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  ShoppingBag,
  Settings,
  Headphones,
} from "lucide-react";
import { signOut } from "next-auth/react";

interface SidebarProps {
  userRole: "admin" | "seller";
  userEmail: string;
  storeName?: string;
  onSelectTab?: (tab: string) => void;
  activeTab?: string;
}

export type { SidebarProps };

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: { label: string; href: string }[];
}

export default function Sidebar({
  userRole,
  userEmail,
  storeName,
  onSelectTab,
  activeTab,
}: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  // Check if animation has already played in this session
  const hasAnimatedBefore =
    typeof window !== "undefined"
      ? sessionStorage.getItem("sidebarAnimated")
      : null;
  const shouldAnimate = !hasAnimatedBefore;

  // Mark as animated after first load
  useEffect(() => {
    if (shouldAnimate) {
      const timer = setTimeout(() => {
        sessionStorage.setItem("sidebarAnimated", "true");
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [shouldAnimate]);

  const adminNavItems: NavItem[] = [
    {
      label: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Products",
      href: "/admin/products",
      icon: Package,
    },
    {
      label: "Orders",
      href: "/admin/orders",
      icon: ShoppingCart,
    },
    {
      label: "Sellers",
      href: "/admin/sellers",
      icon: Users,
      subItems: [
        { label: "All Sellers", href: "/admin/sellers" },
        {
          label: "Pending Verification",
          href: "/admin/sellers?status=pending",
        },
      ],
    },
    {
      label: "Wallet",
      href: "/admin/wallet",
      icon: Wallet,
      subItems: [
        { label: "Overview", href: "/admin/wallet" },
        { label: "Withdrawal Requests", href: "/admin/wallet/requests" },
      ],
    },
  ];

  const sellerNavItems: NavItem[] = [
    {
      label: "Dashboard",
      href: "/seller/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Product Catalog",
      href: "/seller/products",
      icon: Package,
    },
    {
      label: "Orders",
      href: "/seller/orders",
      icon: ShoppingCart,
    },
    {
      label: "Store",
      href: "/seller/store",
      icon: Store,
    },
    {
      label: "Wallet",
      href: "/seller/wallet",
      icon: Wallet,
      subItems: [
        { label: "Overview", href: "/seller/wallet" },
        { label: "Transactions", href: "/seller/wallet/transactions" },
      ],
    },
    {
      label: "Settings",
      href: "/seller/settings",
      icon: Settings,
    },
  ];

  const navItems = userRole === "admin" ? adminNavItems : sellerNavItems;

  // Add Support Chat to navItems
  const fullNavItems = [
    ...navItems,
    {
      label: "Support Chat",
      href: "#support-chat",
      icon: Headphones,
      isChat: true,
    },
  ];

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const isActive = (href: string) => pathname === href;
  const isSubItemActive = (href: string) => pathname === href;

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <motion.div
      initial={shouldAnimate ? { x: -100 } : { x: 0 }}
      animate={{ x: 0 }}
      className={`sidebar h-screen fixed left-0 top-0 z-50 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <motion.div
                initial={shouldAnimate ? { opacity: 0 } : { opacity: 1 }}
                animate={{ opacity: 1 }}
                className="flex items-center space-x-2"
              >
                {userRole === "admin" ? (
                  <Shield className="w-6 h-6 text-primary" />
                ) : (
                  <ShoppingBag className="w-6 h-6 text-primary" />
                )}
                <span className="font-bold text-lg text-foreground">
                  {userRole === "admin" ? "Admin" : "Seller"}
                </span>
              </motion.div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 rounded-md hover:bg-sidebar-hover transition-colors"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              ) : (
                <ChevronLeft className="w-4 h-4 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {fullNavItems.map((item) => (
            <div key={item.label}>
              {"isChat" in item && item.isChat ? (
                <div
                  className={`sidebar-item flex items-center px-3 py-2 text-sm font-medium cursor-pointer ${
                    activeTab === "chat"
                      ? "active"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => onSelectTab && onSelectTab("chat")}
                >
                  <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  {!isCollapsed && (
                    <motion.span
                      initial={shouldAnimate ? { opacity: 0 } : { opacity: 1 }}
                      animate={{ opacity: 1 }}
                      className="flex-1"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
              ) : (
                <Link href={item.href}>
                  <div
                    className={`sidebar-item flex items-center px-3 py-2 text-sm font-medium cursor-pointer ${
                      isActive(item.href)
                        ? "active"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    {!isCollapsed && (
                      <motion.span
                        initial={
                          shouldAnimate ? { opacity: 0 } : { opacity: 1 }
                        }
                        animate={{ opacity: 1 }}
                        className="flex-1"
                      >
                        {item.label}
                      </motion.span>
                    )}
                    {!isCollapsed && "subItems" in item && item.subItems && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleExpanded(item.label);
                        }}
                        className="ml-auto"
                      >
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${
                            expandedItems.includes(item.label)
                              ? "rotate-90"
                              : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>
                </Link>
              )}
              {/* Sub-items */}
              {!isCollapsed &&
                "subItems" in item &&
                item.subItems &&
                expandedItems.includes(item.label) && (
                  <motion.div
                    initial={
                      shouldAnimate
                        ? { opacity: 0, height: 0 }
                        : { opacity: 1, height: "auto" }
                    }
                    animate={{ opacity: 1, height: "auto" }}
                    className="ml-6 space-y-1"
                  >
                    {item.subItems.map((subItem: any) => (
                      <Link key={subItem.href} href={subItem.href}>
                        <div
                          className={`sidebar-item flex items-center px-3 py-2 text-sm cursor-pointer ${
                            isSubItemActive(subItem.href)
                              ? "text-primary bg-sidebar-active bg-opacity-20"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <span className="w-2 h-2 bg-current rounded-full mr-3" />
                          {subItem.label}
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
            </div>
          ))}
        </nav>

        {/* User Info & Sign Out */}
        <div className="p-4 border-t border-border">
          {!isCollapsed && (
            <motion.div
              initial={shouldAnimate ? { opacity: 0 } : { opacity: 1 }}
              animate={{ opacity: 1 }}
              className="mb-3"
            >
              <div className="text-sm font-medium text-foreground truncate">
                {userEmail}
              </div>
              {storeName && (
                <div className="text-xs text-muted-foreground truncate">
                  {storeName}
                </div>
              )}
            </motion.div>
          )}
          <button
            onClick={handleSignOut}
            className="sidebar-item flex items-center w-full px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <LogOut className="w-5 h-5 mr-3 flex-shrink-0" />
            {!isCollapsed && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
