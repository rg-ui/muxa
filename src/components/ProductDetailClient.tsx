"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  CreditCard,
  Lock,
  Wrench,
  Plus,
  Minus,
  ChevronRight,
  Check,
} from "lucide-react";
import type { Product } from "@/lib/catalog";
import {
  formatINR,
  formatINRCompact,
  calculateEmi,
} from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  specs: { label: string; value: string }[];
  related: Product[];
}

const FAQS = [
  {
    q: "How do I assemble my Muxa chair?",
    a: "Every Muxa chair ships with a step-by-step illustrated manual and an Allen key toolkit inside the box. Assembly takes just 10–15 minutes—no extra tools required.",
  },
  {
    q: "What is covered under Shipping, Warranty & Return Policy?",
    a: "We offer Free Pan-India Shipping, a 30-Day Easy Return Policy, and up to 3 Years Comprehensive Manufacturing Warranty on hydraulics, mechanism, and frame.",
  },
  {
    q: "Are bulk / corporate GST invoices available?",
    a: "Yes! All orders include GST tax invoices. For 5+ chairs, contact our B2B desk for special wholesale pricing.",
  },
];

export function ProductDetailClient({
  product,
  specs,
  related,
}: ProductDetailClientProps) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [imageIdx, setImageIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"description" | "features" | "specs">("description");
  const [pincode, setPincode] = useState("");
  const [pincodeMsg, setPincodeMsg] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [reviews, setReviews] = useState([
    {
      name: "Siddharth Rao",
      role: "Software Engineer",
      rating: 5,
      text: "Super comfortable for 10+ hours of coding. Lumbar support and build quality feel rock solid.",
      date: "2 weeks ago",
    },
    {
      name: "Neha Kulkarni",
      role: "Interior Architect",
      rating: 5,
      text: "Clean aesthetics and accurate dimensions. Ordered multiple units for our studio.",
      date: "1 month ago",
    },
    {
      name: "Vikram Singh",
      role: "Operations Lead",
      rating: 4,
      text: "Easy 15-minute assembly and smooth hydraulic lift. Great value compared to retail showrooms.",
      date: "1 month ago",
    },
  ]);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [newRevName, setNewRevName] = useState("");
  const [newRevText, setNewRevText] = useState("");

  const { addToCart, showToast } = useStore();
  const activeVariant = product.variants[variantIdx] || product.variants[0];
  const images = activeVariant.images;
  const activeImage = images[imageIdx] || images[0];
  const emi = calculateEmi(activeVariant.price);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setPincodeMsg("Please enter a valid 6-digit Indian pincode.");
      return;
    }
    setPincodeMsg(
      `Express delivery available to ${pincode.trim()} — Estimated dispatch in 24–48 hrs.`
    );
  };

  return (
    <div className="bg-[#111111] text-white min-h-screen">
      {/* ABOVE-THE-FOLD 50/50 SPLIT */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: IMAGE GALLERY */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative bg-[#1B1D24] border border-white/10 rounded-xl aspect-square flex items-center justify-center p-6 overflow-hidden">
              <img
                src={activeImage}
                alt={`${product.title} - ${activeVariant.colorName}`}
                className="max-h-full max-w-full object-contain"
              />
              {product.discountPercent > 0 && (
                <span className="absolute top-4 right-4 bg-[#198754] text-white text-xs font-bold px-3 py-1 rounded-full">
                  -{product.discountPercent}% OFF
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setImageIdx(idx)}
                    className={`w-20 h-20 rounded-lg bg-[#1B1D24] border p-1.5 shrink-0 flex items-center justify-center transition-all ${
                      imageIdx === idx
                        ? "border-[#E59A3B] ring-1 ring-[#E59A3B]"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`View ${idx + 1}`}
                      className="max-h-full max-w-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: BUY BOX */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5D8B1] mb-1.5">
                {product.collection} &bull; SKU {activeVariant.sku}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-wide text-white leading-tight">
                {product.title}
              </h1>
            </div>

            {/* Teal Stars + Reviews Anchor */}
            <a
              href="#customer-reviews"
              className="inline-flex items-center gap-2 hover:opacity-90"
            >
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="w-4 h-4 fill-[#188A76] text-[#188A76]"
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-gray-300 underline">
                {product.reviewCount} reviews
              </span>
            </a>

            {/* Pricing */}
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white">
                {formatINR(activeVariant.price)}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                <span className="text-gray-400">M.R.P.</span>
                <span className="text-gray-400 line-through">
                  {formatINR(activeVariant.mrp)}
                </span>
                <span className="text-[#22C55E] font-bold">
                  You save {product.discountPercent}%
                </span>
              </div>
              <p className="text-[11px] text-gray-400">
                Inclusive of all taxes
              </p>
            </div>

            {/* EMI Box */}
            <div className="bg-[#1A1C23] border border-white/10 rounded-lg p-3.5 flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className="bg-[#198754] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    NEW
                  </span>
                  <span className="text-xs font-bold text-white">
                    {formatINRCompact(emi)}/month | 3/6 EMI options
                  </span>
                </div>
                <p className="text-[11px] text-gray-400">
                  No Cost EMI on UPI &amp; Cards
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  showToast(`Instant EMI pre-approved from ${formatINRCompact(emi)}/mo!`)
                }
                className="bg-[#0A55B5] hover:bg-[#084494] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded shrink-0"
              >
                CHECK LIMIT
              </button>
            </div>

            {/* Color Selector */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-gray-300">
                Color:{" "}
                <span className="text-white font-bold">
                  {activeVariant.colorName}
                </span>
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.sku}
                    type="button"
                    onClick={() => {
                      setVariantIdx(idx);
                      setImageIdx(0);
                    }}
                    title={v.colorName}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      variantIdx === idx
                        ? "border-[#E59A3B] scale-110 ring-2 ring-[#E59A3B]/40"
                        : "border-white/30 hover:scale-105"
                    }`}
                    style={{ backgroundColor: v.colorHex }}
                  />
                ))}
              </div>
            </div>

            {/* Stock Status */}
            <p className="text-xs font-semibold text-[#22C55E] flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              Stock is available &amp; ready to ship!
            </p>

            {/* Primary Pill Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => addToCart(product, activeVariant, qty, true)}
                className="w-full py-3.5 rounded-full bg-[#0A55B5] hover:bg-[#084494] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                ADD TO CART
              </button>
              <button
                type="button"
                onClick={() => addToCart(product, activeVariant, qty, true)}
                className="w-full py-3.5 rounded-full buy-now-glow text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                BUY IT NOW
              </button>
            </div>

            {/* 5-Icon Trust Strip */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 sm:gap-2 py-4 border-y border-white/10 text-center">
              {[
                { Icon: Truck, label: "Free Shipping" },
                { Icon: RotateCcw, label: "30 Days Return" },
                { Icon: ShieldCheck, label: "3 Yrs Warranty" },
                { Icon: CreditCard, label: "No Cost EMI" },
                { Icon: Lock, label: "Secure Pay" },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <Icon className="w-5 h-5 text-[#F5D8B1]" />
                  <span className="text-[10px] text-gray-300 leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </div>

            {/* Pincode Checker */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-white">Check Availability</p>
              <form
                onSubmit={handlePincodeCheck}
                className="flex bg-white rounded overflow-hidden max-w-sm"
              >
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter pincode"
                  className="flex-1 px-3 py-2 text-xs text-[#232323] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#198754] hover:bg-[#146c43] text-white text-xs font-bold px-4"
                >
                  Check
                </button>
              </form>
              {pincodeMsg && (
                <p className="text-xs text-[#22C55E]">{pincodeMsg}</p>
              )}
              <p className="text-[11px] text-gray-400 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-[#E59A3B]" />
                Easy DIY 15-minute assembly toolkit included inside box.
              </p>
            </div>

            {/* Tabbed Details Card (Description | Features | Specs) */}
            <div className="rounded-xl bg-gradient-to-br from-[#1C1829] to-[#15151C] border border-white/10 p-5">
              <div className="flex items-center gap-6 border-b border-white/10 pb-3 mb-4">
                {(["description", "features", "specs"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs font-bold uppercase tracking-wider pb-1 border-b-2 transition-colors ${
                      activeTab === tab
                        ? "border-[#E59A3B] text-white"
                        : "border-transparent text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {activeTab === "description" && (
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  The <strong>{product.title}</strong> is engineered by Muxa
                  Ergonomics for superior daily comfort, balanced weight
                  distribution, and lasting durability. Designed with{" "}
                  {product.dimensions.width} × {product.dimensions.height} ×{" "}
                  {product.dimensions.depth} cm proportions, it fits seamlessly
                  into modern workspaces, studios, and homes.
                </p>
              )}

              {activeTab === "features" && (
                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300">
                  {[
                    "Adjusts As Per You — Contoured posture alignment for long sessions",
                    "Breathable & Durable Upholstery — Built for Indian weather",
                    "Heavy-Duty Base — Tested for stability and smooth rolling",
                    "30-Day Return & Warranty Protection — Peace of mind guaranteed",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E] mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "specs" && (
                <div className="divide-y divide-white/10 text-xs">
                  {specs.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 flex justify-between gap-4"
                    >
                      <span className="text-gray-400">{row.label}</span>
                      <span className="text-white font-semibold text-right">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS (JUDGE.ME STYLE) */}
      <section
        id="customer-reviews"
        className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12"
      >
        <div className="border border-white/15 rounded-xl p-6 sm:p-8 bg-[#16171D]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase mb-2">
                Customer Reviews
              </h2>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-5 h-5 fill-[#188A76] text-[#188A76]"
                    />
                  ))}
                </div>
                <span className="text-sm font-bold">
                  {product.rating.toFixed(2)} out of 5
                </span>
                <span className="text-xs text-gray-400">
                  Based on {product.reviewCount} reviews
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setReviewFormOpen((v) => !v)}
              className="bg-[#188A76] hover:bg-[#147362] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded"
            >
              Write a review
            </button>
          </div>

          {reviewFormOpen && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newRevName.trim() || !newRevText.trim()) return;
                setReviews((prev) => [
                  {
                    name: newRevName.trim(),
                    role: "Verified Buyer",
                    rating: 5,
                    text: newRevText.trim(),
                    date: "Just now",
                  },
                  ...prev,
                ]);
                setNewRevName("");
                setNewRevText("");
                setReviewFormOpen(false);
                showToast("Thank you! Your review has been posted.");
              }}
              className="my-6 p-4 bg-[#1F212A] rounded-lg space-y-3"
            >
              <input
                type="text"
                required
                value={newRevName}
                onChange={(e) => setNewRevName(e.target.value)}
                placeholder="Your Name"
                className="w-full bg-[#111111] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none"
              />
              <textarea
                required
                rows={3}
                value={newRevText}
                onChange={(e) => setNewRevText(e.target.value)}
                placeholder="Share your experience with this chair..."
                className="w-full bg-[#111111] border border-white/20 px-3 py-2 text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#188A76] text-white text-xs font-bold px-5 py-2 rounded"
              >
                Submit Review
              </button>
            </form>
          )}

          <div className="divide-y divide-white/10 mt-4">
            {reviews.map((rev, idx) => (
              <div key={idx} className="py-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-3.5 h-3.5 ${
                          s <= rev.rating
                            ? "fill-[#188A76] text-[#188A76]"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500">{rev.date}</span>
                </div>
                <p className="text-xs font-bold text-white">
                  {rev.name}{" "}
                  <span className="text-gray-400 font-normal">
                    &bull; {rev.role}
                  </span>
                </p>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {rev.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ALL YOUR QUESTIONS ANSWERED (FAQ ACCORDION) */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
        <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-center mb-6">
          ALL YOUR QUESTIONS ANSWERED
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="rounded-xl bg-[#1A1826] border border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left text-xs sm:text-sm font-bold text-white"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-[#E59A3B] shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#E59A3B] shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-gray-300 leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {related.length > 0 && (
        <section className="bg-white text-[#232323] py-14 mt-8">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase">
                Related Products
              </h2>
              <Link
                href="/collections/all"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#0A55B5] hover:underline"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STICKY BOTTOM ADD-TO-CART BAR */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white text-[#232323] border-t border-gray-200 shadow-2xl py-2.5 px-4 sm:px-6">
          <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={activeImage}
                alt={product.title}
                className="w-10 h-10 object-contain bg-[#F6F6F6] rounded p-1 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate">{product.title}</p>
                <p className="text-[11px] text-gray-500">
                  {activeVariant.colorName} &bull;{" "}
                  <strong className="text-[#232323]">
                    {formatINR(activeVariant.price)}
                  </strong>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:inline-flex items-center border border-gray-300 rounded">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-2.5 py-1.5 text-xs font-bold"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="px-2.5 py-1.5 text-xs font-bold"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product, activeVariant, qty, true)}
                className="bg-[#0A55B5] hover:bg-[#084494] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded-full"
              >
                ADD TO CART
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
