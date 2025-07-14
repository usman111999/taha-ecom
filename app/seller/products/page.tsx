"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Package,
  Search,
  Plus,
  Minus,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "@/components/DashboardLayout";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isActive: boolean;
}

interface SellerProduct {
  _id: string;
  productId: Product;
  sellerId: string;
  isActive: boolean;
}

export default function SellerProductsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [sellerProducts, setSellerProducts] = useState<SellerProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    if (status === "loading") return;

    if (!session || (session.user as any)?.role !== "seller") {
      router.push("/auth/signin?role=seller");
      return;
    }

    if ((session.user as any)?.verificationStatus === "pending") {
      router.push("/seller/pending");
      return;
    }

    if ((session.user as any)?.verificationStatus === "rejected") {
      router.push("/seller/rejected");
      return;
    }

    fetchData();
  }, [session, status, router]);

  const fetchData = async () => {
    try {
      const [productsResponse, sellerProductsResponse] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/seller/products"),
      ]);

      if (productsResponse.ok) {
        const productsData = await productsResponse.json();
        setProducts(productsData);
      }

      if (sellerProductsResponse.ok) {
        const sellerProductsData = await sellerProductsResponse.json();
        setSellerProducts(sellerProductsData);
      }
    } catch {
      console.error("Error fetching data");
    } finally {
      setIsLoading(false);
    }
  };

  const addProductToStore = async (productId: string) => {
    try {
      const response = await fetch("/api/seller/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });

      if (response.ok) {
        toast.success("Product added to store successfully!");
        fetchData();
      } else {
        toast.error("Failed to add product to store");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  const removeProductFromStore = async (productId: string) => {
    try {
      const response = await fetch(`/api/seller/products/${productId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Product removed from store successfully!");
        fetchData();
      } else {
        toast.error("Failed to remove product from store");
      }
    } catch {
      toast.error("An error occurred");
    }
  };

  const isProductInStore = (productId: string) => {
    return sellerProducts.some((sp) => sp.productId._id === productId);
  };

  const categories = Array.from(
    new Set(products.map((product) => product.category))
  );

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (status === "loading" || isLoading) {
    return (
      <DashboardLayout requiredRole="seller" title="Product Catalog">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout requiredRole="seller" title="Product Catalog">
      {/* Filters */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input w-full pl-10 pr-4 py-2"
              />
            </div>
          </div>
          <div className="sm:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input w-full px-4 py-2"
            >
              <option value="all">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {filteredProducts.map((product) => {
          const isInStore = isProductInStore(product._id);

          return (
            <motion.div
              key={product._id}
              className="card overflow-hidden hover:shadow-lg transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-48 object-cover"
                />
                {isInStore && (
                  <div className="absolute top-2 right-2 bg-success text-white p-1 rounded-full">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                  {product.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-success">
                    ${product.price}
                  </span>
                  <span className="text-xs text-muted-foreground bg-sidebar-hover px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>
                <button
                  onClick={() =>
                    isInStore
                      ? removeProductFromStore(product._id)
                      : addProductToStore(product._id)
                  }
                  className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition-colors ${
                    isInStore
                      ? "bg-destructive/20 text-destructive hover:bg-destructive/30"
                      : "btn-primary"
                  }`}
                >
                  {isInStore ? (
                    <>
                      <Minus className="w-4 h-4" />
                      Remove from Store
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Add to Store
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">
            No products found
          </h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}
    </DashboardLayout>
  );
}
