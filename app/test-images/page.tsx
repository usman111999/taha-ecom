"use client";

import { useState, useEffect } from "react";
import SimpleImage from "@/components/SimpleImage";

interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isActive: boolean;
}

export default function TestImagesPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products?limit=5");
        const data = await response.json();
        console.log("Products data:", data);
        setProducts(data.products || []);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto p-8">
        <h1 className="text-2xl font-bold mb-4">Loading products...</h1>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Image Loading Test</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">{product.title}</h3>
            <p className="text-sm text-gray-600 mb-2">
              Image URL: {product.image}
            </p>

            <div className="mb-4">
              <SimpleImage
                src={product.image}
                alt={product.title}
                width={200}
                height={150}
                className="w-full h-32 object-cover rounded"
              />
            </div>

            <p className="text-sm text-gray-600">Price: ${product.price}</p>
            <p className="text-sm text-gray-600">
              Category: {product.category}
            </p>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-600">No products found</p>
        </div>
      )}
    </div>
  );
}
