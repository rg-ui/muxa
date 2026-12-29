"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Trash2, Plus, Minus, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/catalog";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    cartSubtotal,
    cartMrpTotal,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");

  if (!isCartOpen) return null;

  const totalSavings = Math.max(0, cartMrpTotal - cartSubtotal);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      setOrderPlaced(false);
      setCheckoutOpen(false);
      setIsCartOpen(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-[95] bg-black/50 flex justify-end">
      <div className="flex-1" onClick={() => setIsCartOpen(false)} />
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#232323]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#232323]">
              Your Muxa Cart ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            className="text-gray-500 hover:text-black"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 className="w-14 h-14 text-[#1E8E3E] mb-3" />
              <h3 className="text-lg font-bold text-[#232323]">
                Order Confirmed!
              </h3>
              <p className="text-xs text-gray-500 mt-1 max-w-xs">
                Thank you {customerName || "for shopping with Muxa"}. Our team
                will reach out shortly with dispatch details.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-sm font-semibold text-[#232323]">
                Your cart is empty
              </p>
              <p className="text-xs text-gray-500 mt-1 mb-5">
                Explore Muxa ergonomic, executive &amp; cafe chairs.
              </p>
              <Link
                href="/collections/all"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-2.5 bg-[#232323] text-white text-xs font-bold uppercase tracking-wider"
              >
                Shop Chairs
              </Link>
            </div>
          ) : checkoutOpen ? (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#232323]">
                Express Checkout
              </h3>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Mobile / WhatsApp Number"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <input
                type="text"
                required
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
                placeholder="Delivery Address & Pincode"
                className="w-full border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <div className="bg-[#F8F8F8] p-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span>Order Total</span>
                  <span className="font-bold">{formatINR(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#1E8E3E]">
                  <span>Total Savings</span>
                  <span>-{formatINR(totalSavings)}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="w-1/3 border border-[#232323] py-3 text-xs font-bold uppercase"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#0A55B5] hover:bg-[#084494] text-white py-3 text-xs font-bold uppercase tracking-wider"
                >
                  Confirm Order
                </button>
              </div>
            </form>
          ) : (
            cart.map((item) => (
              <div
                key={item.sku}
                className="flex gap-3 pb-4 border-b border-gray-100"
              >
                <Link
                  href={`/products/${item.slug}`}
                  onClick={() => setIsCartOpen(false)}
                  className="w-20 h-20 bg-[#F6F6F6] shrink-0 p-1.5 flex items-center justify-center"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="text-xs font-bold text-[#232323] hover:text-[#E59A3B] line-clamp-2"
                  >
                    {item.title}
                  </Link>
                  <p className="text-[11px] text-gray-500 mt-0.5">
                    Color: {item.colorName} &bull; SKU: {item.sku}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-[#232323]">
                      {formatINR(item.price)}
                    </span>
                    <span className="text-[11px] text-gray-400 line-through">
                      {formatINR(item.mrp)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="inline-flex items-center border border-gray-300">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.sku, item.quantity - 1)
                        }
                        className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.sku, item.quantity + 1)
                        }
                        className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.sku)}
                      className="text-gray-400 hover:text-red-600"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && !checkoutOpen && !orderPlaced && (
          <div className="p-5 border-t border-gray-200 bg-[#FAFAFA] space-y-3">
            {totalSavings > 0 && (
              <div className="text-xs text-[#1E8E3E] font-semibold bg-[#1E8E3E]/10 px-3 py-1.5 text-center">
                You are saving {formatINR(totalSavings)} on this order!
              </div>
            )}
            <div className="flex items-center justify-between text-sm font-bold text-[#232323]">
              <span>Subtotal</span>
              <span>{formatINR(cartSubtotal)}</span>
            </div>
            <button
              type="button"
              onClick={() => setCheckoutOpen(true)}
              className="w-full py-3 bg-[#232323] hover:bg-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
