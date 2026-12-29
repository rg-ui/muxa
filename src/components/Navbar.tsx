"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { searchProducts, formatINRCompact } from "@/lib/catalog";

const NAV_ITEMS = [
  { label: "ALL PRODUCTS", href: "/collections/all" },
  { label: "ERGONOMIC CHAIRS", href: "/collections/ergonomic-office-chairs" },
  { label: "EXECUTIVE CHAIRS", href: "/collections/executive-leatherette" },
  { label: "CAFE & DINING", href: "/collections/cafe-dining-chairs" },
  { label: "BAR STOOLS", href: "/collections/bar-stools-lounge" },
  { label: "BESTSELLERS", href: "/#bestsellers" },
  { label: "BULK ORDERS", href: "/bulk-orders" },
];

export function Navbar() {
  const {
    cartCount,
    wishlistCount,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    isLoginOpen,
    setIsLoginOpen,
    showToast,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const searchResults = searchQuery.trim()
    ? searchProducts(searchQuery).slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setIsSearchOpen(false);
    router.push(`/collections/all?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
        {/* Announcement Bar */}
        <Link
          href="/collections/all"
          className="block w-full bg-[#F5D8B1] text-black text-center py-1.5 sm:py-2 px-3 text-[11px] sm:text-[15px] font-normal leading-4 sm:leading-5 hover:opacity-95 transition-opacity truncate"
        >
          Upgrade Your Everyday Comfort with{" "}
          <span className="font-semibold">Muxa Ergonomics</span> — Free Shipping
        </Link>

        {/* Tier 1: Utility Header (collapses slightly when scrolled) */}
        <div
          className={`bg-white border-b border-gray-100 transition-all duration-200 ${
            scrolled ? "py-2" : "py-3.5"
          }`}
        >
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
            {/* Left: Mobile Menu Button (or Compact Nav Logo on scroll) */}
            <div className="flex items-center gap-3 flex-1">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 text-[#232323]"
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
              <Link
                href="/"
                className={`items-center gap-2 ${
                  scrolled ? "flex" : "hidden lg:flex lg:opacity-0 lg:pointer-events-none"
                }`}
              >
                <img
                  src="/images/muxa-logo.png"
                  alt="Muxa Ergonomics"
                  className="h-9 w-auto object-contain"
                />
              </Link>
            </div>

            {/* Center: Main Brand Logo */}
            <Link
              href="/"
              className={`flex items-center justify-center shrink-0 ${
                scrolled ? "lg:hidden" : ""
              }`}
            >
              <img
                src="/images/muxa-logo.png"
                alt="Muxa Ergonomics"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </Link>

            {/* Right: Search, Account, Wishlist, Cart */}
            <div className="flex items-center justify-end gap-4 sm:gap-5 flex-1">
              <form
                onSubmit={handleSearchSubmit}
                className="hidden md:flex items-center border-b border-[#232323]/60 pb-1 w-44 lg:w-52"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (e.target.value.trim()) setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  placeholder="Search Site"
                  className="w-full bg-transparent text-xs text-[#232323] placeholder-[#666] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="text-[#232323] hover:text-[#E59A3B]"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="md:hidden text-[#232323]"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                className="hidden sm:inline-flex text-[#232323] hover:text-[#E59A3B] transition-colors"
                aria-label="Account"
              >
                <User className="w-5 h-5" />
              </button>

              <Link
                href="/collections/all"
                className="relative text-[#232323] hover:text-[#E59A3B] transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-[#E59A3B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative text-[#232323] hover:text-[#E59A3B] transition-colors"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-[#E59A3B] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tier 2: Desktop Navigation Bar */}
        <nav className="hidden lg:block bg-white border-b border-gray-200">
          <div className="max-w-[1380px] mx-auto px-6 flex items-center justify-center gap-7 py-2.5">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="group inline-flex items-center gap-1 text-[12px] font-bold tracking-wider text-[#232323] hover:text-[#E59A3B] transition-colors uppercase"
              >
                <span>{item.label}</span>
                <ChevronDown className="w-3.5 h-3.5 text-gray-500 group-hover:text-[#E59A3B]" />
              </Link>
            ))}
          </div>
        </nav>

        {/* Tier 2 Mobile: Horizontal Quick Category Strip */}
        <nav className="lg:hidden bg-white border-b border-gray-200 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 px-3 py-2 whitespace-nowrap">
            {NAV_ITEMS.slice(0, 6).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[10px] font-bold tracking-wider uppercase px-3 py-1.5 rounded-full bg-[#F5F5F5] text-[#232323] active:bg-[#232323] active:text-white shrink-0"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Live Search Dropdown Overlay */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/40 flex items-start justify-center pt-20 px-4"
          onClick={() => setIsSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-md shadow-2xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <form onSubmit={handleSearchSubmit} className="flex items-center gap-3 border-b border-gray-200 pb-3">
              <Search className="w-5 h-5 text-gray-400" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ergonomic chairs, executive chairs, cafe chairs..."
                className="flex-1 text-sm text-[#232323] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="text-gray-500 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </form>

            {searchQuery.trim() ? (
              <div className="mt-4 space-y-2 max-h-80 overflow-y-auto">
                {searchResults.length > 0 ? (
                  searchResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded transition-colors"
                    >
                      <img
                        src={p.variants[0]?.images[0]}
                        alt={p.title}
                        className="w-12 h-12 object-contain bg-[#F6F6F6] rounded p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[#232323] truncate">
                          {p.title}
                        </p>
                        <p className="text-xs text-gray-500">{p.collection}</p>
                      </div>
                      <span className="text-sm font-bold text-[#232323]">
                        {formatINRCompact(p.price)}
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-gray-500 py-4 text-center">
                    No chairs found for &ldquo;{searchQuery}&rdquo;
                  </p>
                )}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {["Ambition", "Emperor", "Jainy", "Charlie Cafe", "Camry", "Marvel"].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSearchQuery(tag)}
                      className="text-xs px-3 py-1.5 rounded-full bg-gray-100 hover:bg-[#F5D8B1] text-[#232323] font-medium"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[80] bg-black/50 flex">
          <div className="w-72 bg-white h-full p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                <span className="font-display text-lg font-bold tracking-widest">
                  MUXA
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-5 flex flex-col gap-4">
                {[
                  { label: "HOME", href: "/" },
                  { label: "BLOGS", href: "/blogs" },
                  { label: "CONTACT US", href: "/contact" },
                  { label: "BULK ORDERS", href: "/bulk-orders" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-wider uppercase text-[#232323] hover:text-[#E59A3B]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsLoginOpen(true);
              }}
              className="w-full py-2.5 bg-[#232323] text-white text-xs font-bold uppercase tracking-wider"
            >
              Customer Login
            </button>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
        </div>
      )}

      {/* Account Login Modal (matching GreenSoul Customer Login) */}
      {isLoginOpen && (
        <div
          className="fixed inset-0 z-[90] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setIsLoginOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white p-6 rounded shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-[#232323] uppercase tracking-wide mb-1">
              Customer Login
            </h3>
            <p className="text-xs text-gray-500 mb-5">
              Sign in to track your Muxa chair orders & warranty.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setIsLoginOpen(false);
                showToast("Signed in to Muxa Account!");
              }}
              className="space-y-3"
            >
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <input
                type="password"
                required
                placeholder="Password"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <button
                type="submit"
                className="w-full bg-[#232323] text-white py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-black"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
