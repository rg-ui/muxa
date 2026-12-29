"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product, ProductVariant } from "@/lib/catalog";

export interface CartItem {
  productId: string;
  slug: string;
  title: string;
  sku: string;
  colorName: string;
  colorHex: string;
  price: number;
  mrp: number;
  image: string;
  quantity: number;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  wishlistCount: number;
  cartSubtotal: number;
  cartMrpTotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isLoginOpen: boolean;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsLoginOpen: (open: boolean) => void;
  addToCart: (product: Product, variant: ProductVariant, qty?: number, openDrawer?: boolean) => void;
  removeFromCart: (sku: string) => void;
  updateQuantity: (sku: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("muxa_cart");
      const savedWish = localStorage.getItem("muxa_wishlist");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("muxa_cart", JSON.stringify(cart));
      localStorage.setItem("muxa_wishlist", JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [cart, wishlist, hydrated]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const addToCart = (
    product: Product,
    variant: ProductVariant,
    qty = 1,
    openDrawer = true
  ) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.sku === variant.sku);
      if (existing) {
        return prev.map((item) =>
          item.sku === variant.sku
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          title: product.title,
          sku: variant.sku,
          colorName: variant.colorName,
          colorHex: variant.colorHex,
          price: variant.price,
          mrp: variant.mrp,
          image: variant.images[0] || "/images/muxa-logo.png",
          quantity: qty,
        },
      ];
    });
    showToast(`Added ${product.title} (${variant.colorName}) to cart`);
    if (openDrawer) setIsCartOpen(true);
  };

  const removeFromCart = (sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku));
  };

  const updateQuantity = (sku: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(sku);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.sku === sku ? { ...item, quantity: qty } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const cartMrpTotal = cart.reduce((acc, item) => acc + item.mrp * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        wishlistCount,
        cartSubtotal,
        cartMrpTotal,
        isCartOpen,
        isSearchOpen,
        isLoginOpen,
        toastMessage,
        setIsCartOpen,
        setIsSearchOpen,
        setIsLoginOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-[#232323] text-white text-xs sm:text-sm font-medium px-5 py-3 rounded-full shadow-xl border border-white/10">
          {toastMessage}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
