"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Edit as EditIcon } from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import Image from "next/image";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isActive: boolean;
  createdAt: string;
}

const PRODUCTS_PER_PAGE = 20;

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Product>>({});
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/products?page=${currentPage}&limit=${PRODUCTS_PER_PAGE}`
        );
        if (res.ok) {
          const data = await res.json();
          if (isMounted) {
            setProducts(data.products);
            setTotal(data.total);
          }
        } else {
          if (isMounted) {
            setProducts([]);
            setTotal(0);
          }
        }
      } catch {
        if (isMounted) {
          setProducts([]);
          setTotal(0);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };
    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, [currentPage]);

  // Pagination logic - use server-side data directly
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE);
  const paginatedProducts = products; // No client-side filtering needed

  // Client-side search filter (only for current page)
  const filteredProducts = paginatedProducts.filter(
    (product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditProduct = (product: Product) => {
    setEditingProductId(product._id);
    setEditForm({ ...product, price: Number(product.price) });
    setShowEditModal(true);
  };

  const handleEditFormChange = (
    field: keyof Product,
    value: string | number
  ) => {
    setEditForm((prev) => ({
      ...prev,
      [field]: field === "price" ? Number(value) : value,
    }));
  };

  const handleSaveProduct = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p._id === productId
          ? { ...p, ...editForm, price: Number(editForm.price) }
          : p
      )
    );
    setEditingProductId(null);
    setEditForm({});
    setShowEditModal(false);
  };

  const handleCancelEdit = () => {
    setEditingProductId(null);
    setEditForm({});
    setShowEditModal(false);
  };

  const allCategories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <DashboardLayout requiredRole="admin" title="Product Management">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="card"
      >
        <div className="px-6 py-4 border-b border-border flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h2 className="text-lg font-semibold text-foreground">
            All Products
          </h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search products..."
              className="input px-3 py-2 w-64"
            />
            <button
              className="btn-primary px-4 py-2"
              onClick={() => setCurrentPage(1)}
            >
              Search
            </button>
          </div>
        </div>
        <div className="table-container">
          <table className="w-full">
            <thead className="table-header">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center">
                    <div className="animate-spin text-primary"></div>
                    <p className="mt-2 text-muted-foreground">
                      Loading products...
                    </p>
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center">
                    <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      No products found
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      No products match your search criteria.
                    </p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product._id} className="table-row">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Image
                          className="h-12 w-12 rounded-lg object-cover mr-4"
                          src={product.image}
                          alt={product.title}
                          width={48}
                          height={48}
                        />
                        <div>
                          <div className="text-sm font-medium text-foreground line-clamp-1">
                            {product.title.split(" ").slice(0, 5).join(" ")}
                            {product.title.split(" ").length > 20 && "..."}
                          </div>
                          <div className="text-sm text-muted-foreground truncate max-w-xs line-clamp-2">
                            {product.description}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-foreground font-medium">
                      ${product.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          product.isActive
                            ? "text-success bg-success bg-opacity-20"
                            : "text-muted-foreground bg-muted bg-opacity-20"
                        }`}
                      >
                        {product.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="text-primary hover:text-green-400 transition-colors"
                        title="Edit"
                      >
                        <EditIcon className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-8 items-center gap-2 bg-black py-4 rounded-xl">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1 || loading}
              className="px-4 py-2 mx-1 bg-zinc-800 text-white rounded disabled:opacity-50"
            >
              Previous
            </button>
            {/* Page numbers */}
            {(() => {
              const pageNumbers = [];
              let start = Math.max(1, currentPage - 2);
              const end = Math.min(totalPages, start + 5);
              if (end - start < 5) {
                start = Math.max(1, end - 5);
              }
              for (let i = start; i <= end; i++) {
                pageNumbers.push(i);
              }
              return pageNumbers.map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 rounded transition-colors ${
                    page === currentPage
                      ? "bg-green-600 text-white"
                      : "bg-zinc-900 text-white hover:bg-zinc-700"
                  }`}
                  disabled={page === currentPage || loading}
                >
                  {page}
                </button>
              ));
            })()}
            <span className="px-4 py-2 mx-1 text-white">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || loading}
              className="px-4 py-2 mx-1 bg-zinc-800 text-white rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
        {products.length === 0 && !loading && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">
              No products yet
            </h3>
            <p className="text-muted-foreground mb-4">
              No products found in the catalog
            </p>
          </div>
        )}
      </motion.div>
      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/30"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-zinc-900 rounded-xl shadow-lg p-10 w-full max-w-lg text-white space-y-6 overflow-y-auto max-h-[90vh]"
            >
              <h2 className="text-2xl font-bold mb-6 text-white">
                Edit Product
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editingProductId) handleSaveProduct(editingProductId);
                }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Title
                  </label>
                  <input
                    type="text"
                    value={editForm.title ?? ""}
                    onChange={(e) =>
                      handleEditFormChange("title", e.target.value)
                    }
                    className="input w-full bg-zinc-800 text-white border-zinc-700 px-4 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Description
                  </label>
                  <textarea
                    value={editForm.description ?? ""}
                    onChange={(e) =>
                      handleEditFormChange("description", e.target.value)
                    }
                    className="input w-full bg-zinc-800 text-white border-zinc-700 px-4 py-2"
                    rows={3}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Image URL
                  </label>
                  <input
                    type="text"
                    value={editForm.image ?? ""}
                    onChange={(e) =>
                      handleEditFormChange("image", e.target.value)
                    }
                    className="input w-full bg-zinc-800 text-white border-zinc-700 px-4 py-2"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Category
                  </label>
                  <select
                    value={editForm.category ?? ""}
                    onChange={(e) =>
                      handleEditFormChange("category", e.target.value)
                    }
                    className="input w-full bg-zinc-800 text-white border-zinc-700 px-4 py-2"
                    required
                  >
                    {editForm.category &&
                      !allCategories.includes(editForm.category) && (
                        <option value={editForm.category}>
                          {editForm.category}
                        </option>
                      )}
                    {allCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Price
                  </label>
                  <input
                    type="number"
                    value={
                      editForm.price !== undefined &&
                      editForm.price !== null &&
                      String(editForm.price) !== ""
                        ? String(editForm.price)
                        : String(
                            products.find((p) => p._id === editingProductId)
                              ?.price ?? ""
                          )
                    }
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleEditFormChange("price", e.target.value)
                    }
                    className="input w-full bg-zinc-800 text-white border-zinc-700 px-4 py-2"
                    required
                  />
                </div>
                <div className="flex justify-end gap-2 pt-6">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="btn-secondary px-4 py-2 bg-zinc-800 text-white border-zinc-700 hover:bg-zinc-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary px-4 py-2 bg-green-600 text-white hover:bg-green-700"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
