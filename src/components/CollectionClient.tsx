"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { COLLECTIONS } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";

interface CollectionClientProps {
  collectionName: string;
  collectionTagline: string;
  initialProducts: Product[];
}

export function CollectionClient({
  collectionName,
  collectionTagline,
  initialProducts,
}: CollectionClientProps) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [maxPrice, setMaxPrice] = useState<number>(100000);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = initialProducts.filter((p) => {
      const matchesQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.variants.some((v) => v.colorName.toLowerCase().includes(q));
      const matchesPrice = p.price <= maxPrice;
      return matchesQ && matchesPrice;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === "discount") {
      list = [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [initialProducts, query, sortBy, maxPrice]);

  return (
    <div className="bg-white min-h-screen">
      {/* Collection Banner */}
      <div className="bg-[#F5F5F5] border-b border-gray-200 py-8 px-4 sm:px-6">
        <div className="max-w-[1320px] mx-auto">
          <div className="text-xs text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#232323]">
              Home
            </Link>{" "}
            / <span className="text-[#232323] font-semibold">{collectionName}</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#232323]">
            {collectionName}
          </h1>
          <p className="text-xs sm:text-sm text-[#4E4E4E] mt-1">
            {collectionTagline}
          </p>

          {/* Category Quick Pills */}
          <div className="flex overflow-x-auto sm:flex-wrap gap-2 mt-5 pb-1 whitespace-nowrap">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  col.name === collectionName
                    ? "bg-[#232323] text-white border-[#232323]"
                    : "bg-white text-[#232323] border-gray-300 hover:border-[#232323]"
                }`}
              >
                {col.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Filters & Toolbar */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by name, model or color..."
                className="pl-9 pr-3 py-2 border border-gray-300 text-xs w-full sm:w-64 focus:outline-none focus:border-[#232323]"
              />
            </div>

            <div className="flex items-center gap-2 text-xs">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <span className="font-semibold text-[#4E4E4E]">Max Price:</span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="border border-gray-300 px-2.5 py-2 text-xs focus:outline-none"
              >
                <option value={100000}>All Prices</option>
                <option value={3000}>Under ₹3,000</option>
                <option value={6000}>Under ₹6,000</option>
                <option value={12000}>Under ₹12,000</option>
                <option value={25000}>Under ₹25,000</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="text-xs text-gray-500 font-medium">
              Showing <strong className="text-[#232323]">{filtered.length}</strong>{" "}
              products
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 px-3 py-2 text-xs font-semibold focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid (2-col on mobile) */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 pt-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-base font-bold text-[#232323]">
              No matching chairs found
            </p>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Try clearing your search or adjusting the price filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setMaxPrice(100000);
              }}
              className="px-6 py-2 bg-[#232323] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
