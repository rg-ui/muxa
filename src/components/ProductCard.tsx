"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Heart, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { formatINR, formatINRCompact, calculateEmi } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
  showReturnBadge?: boolean;
}

export function ProductCard({ product, showReturnBadge = true }: ProductCardProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const { addToCart, wishlist, toggleWishlist } = useStore();

  const activeVariant = product.variants[selectedIdx] || product.variants[0];
  const isWishlisted = wishlist.includes(product.id);
  const visibleSwatches = product.variants.slice(0, 5);
  const extraCount = product.variants.length - visibleSwatches.length;

  const emi = calculateEmi(activeVariant.price);

  return (
    <div className="group bg-white flex flex-col justify-between transition-shadow hover:shadow-md p-2 sm:p-3 border border-gray-100 sm:border-transparent hover:border-gray-100">
      <div>
        {/* Image Stage */}
        <div className="relative bg-[#F6F6F6] aspect-square overflow-hidden flex items-center justify-center p-2.5 sm:p-4 mb-2.5 sm:mb-3">
          <Link
            href={`/products/${product.slug}`}
            className="w-full h-full flex items-center justify-center"
          >
            <img
              src={activeVariant.images[0]}
              alt={`${product.title} - ${activeVariant.colorName}`}
              loading="lazy"
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Top-left Return Policy Seal */}
          {showReturnBadge && (
            <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 border border-[#232323]/15 flex flex-col items-center justify-center text-center shadow-sm pointer-events-none">
              <span className="text-[6px] sm:text-[7px] font-extrabold leading-tight text-[#232323]">
                30 DAYS
              </span>
              <span className="text-[5px] sm:text-[6px] font-bold leading-tight text-[#E59A3B]">
                RETURN
              </span>
            </div>
          )}

          {/* Top-right Green Discount Pill */}
          {product.discountPercent > 0 && (
            <span className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 bg-[#1E8E3E] text-white text-[9px] sm:text-[11px] font-bold px-1.5 sm:px-2 py-0.5 rounded-sm">
              -{product.discountPercent}%
            </span>
          )}

          {/* Wishlist Heart */}
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Toggle wishlist"
            className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-gray-500 hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Heart
              className={`w-4 h-4 ${
                isWishlisted ? "fill-red-500 text-red-500" : ""
              }`}
            />
          </button>
        </div>

        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-center text-[11px] sm:text-[13px] font-bold text-[#232323] leading-snug line-clamp-2 min-h-[32px] sm:min-h-[36px] hover:text-[#E59A3B] transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Rating Stars */}
        <div className="flex items-center justify-center gap-1 mt-1">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star
                key={s}
                className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-[#F5B400] text-[#F5B400]"
              />
            ))}
          </div>
          <span className="text-[10px] sm:text-[11px] text-[#4E4E4E] font-medium">
            {product.rating.toFixed(1)}
          </span>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-1.5 sm:mt-2 flex-wrap">
          <span className="text-[10px] sm:text-xs text-gray-400 line-through">
            {formatINR(activeVariant.mrp)}
          </span>
          <span className="text-xs sm:text-sm font-bold text-[#232323]">
            {formatINR(activeVariant.price)}
          </span>
        </div>

        {/* EMI Callout */}
        <div className="flex items-center justify-center gap-1.5 mt-1.5">
          <span className="text-[10px] text-[#4E4E4E] font-medium">
            or {formatINRCompact(emi)}/Month
          </span>
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center text-[10px] font-semibold text-[#0688E2] hover:underline"
          >
            Buy on EMI <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Color Swatches */}
        <div className="flex items-center justify-center gap-1.5 mt-2.5 mb-3 min-h-[20px]">
          {visibleSwatches.map((variant, idx) => (
            <button
              key={variant.sku}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              title={variant.colorName}
              aria-label={`Select color ${variant.colorName}`}
              className={`w-4 h-4 rounded-full border transition-transform ${
                selectedIdx === idx
                  ? "ring-2 ring-offset-1 ring-[#232323] scale-110"
                  : "border-gray-300 hover:scale-105"
              }`}
              style={{ backgroundColor: variant.colorHex }}
            />
          ))}
          {extraCount > 0 && (
            <Link
              href={`/products/${product.slug}`}
              className="text-[11px] font-semibold text-[#4E4E4E] hover:text-[#232323] ml-0.5"
            >
              +{extraCount}
            </Link>
          )}
        </div>
      </div>

      {/* Rectangular ADD TO CART Button (GreenSoul style: 0px radius, 1px solid #232323) */}
      <button
        type="button"
        onClick={() => addToCart(product, activeVariant, 1, true)}
        className="w-full h-9 sm:h-[38px] bg-white border border-[#232323] text-[#232323] hover:bg-[#232323] hover:text-white text-[10px] sm:text-[12px] font-bold uppercase tracking-wider transition-colors"
      >
        ADD TO CART
      </button>
    </div>
  );
}
