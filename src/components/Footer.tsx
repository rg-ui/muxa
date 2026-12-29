"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useStore } from "@/context/StoreContext";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
  },
  {
    label: "Twitter",
    path: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
  },
  {
    label: "Instagram",
    path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z",
  },
  {
    label: "YouTube",
    path: "M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z M9.75 15.02V8.48l5.75 3.27-5.75 3.27z",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useStore();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail("");
    showToast("Subscribed to Muxa offers & updates!");
  };

  return (
    <footer className="bg-[#232323] text-white pt-14 pb-8">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: COMPANY */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-white">
              COMPANY
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link href="/" className="hover:text-[#F5D8B1] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-[#F5D8B1] transition-colors">
                  Blogs &amp; Buying Guides
                </Link>
              </li>
              <li>
                <Link href="/collections/all" className="hover:text-[#F5D8B1] transition-colors">
                  All Chairs &amp; Catalog
                </Link>
              </li>
              <li>
                <Link href="/collections/ergonomic-office-chairs" className="hover:text-[#F5D8B1] transition-colors">
                  Ergonomic Office Chairs
                </Link>
              </li>
              <li>
                <Link href="/collections/executive-leatherette" className="hover:text-[#F5D8B1] transition-colors">
                  Executive &amp; Leatherette
                </Link>
              </li>
              <li>
                <Link href="/collections/cafe-dining-chairs" className="hover:text-[#F5D8B1] transition-colors">
                  Cafe &amp; Dining Chairs
                </Link>
              </li>
              <li>
                <Link href="/bulk-orders" className="hover:text-[#F5D8B1] transition-colors">
                  Bulk &amp; Corporate Queries
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: INFORMATION */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-white">
              INFORMATION
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <Link href="/#why-choose-us" className="hover:text-[#F5D8B1] transition-colors">
                  Warranty Policy (Up to 3 Years)
                </Link>
              </li>
              <li>
                <Link href="/#why-choose-us" className="hover:text-[#F5D8B1] transition-colors">
                  30 Days Return Policy
                </Link>
              </li>
              <li>
                <Link href="/#why-choose-us" className="hover:text-[#F5D8B1] transition-colors">
                  Shipping &amp; Pan-India Delivery
                </Link>
              </li>
              <li>
                <Link href="/#our-story" className="hover:text-[#F5D8B1] transition-colors">
                  BIFMA Certification &amp; Quality
                </Link>
              </li>
              <li>
                <Link href="/collections/all" className="hover:text-[#F5D8B1] transition-colors">
                  Assembly Guide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5D8B1] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: STAY CONNECTED + NEWSLETTER */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5 text-white">
              STAY CONNECTED
            </h4>
            <div className="flex items-center gap-3 mb-4">
              {SOCIAL_LINKS.map(({ label, path }) => (
                <a
                  key={label}
                  href="#stay-connected"
                  aria-label={label}
                  className="w-8 h-8 rounded-full bg-white text-[#232323] flex items-center justify-center hover:bg-[#F5D8B1] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                  >
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
            <p className="text-[11px] font-bold tracking-wider uppercase text-gray-300 mb-5">
              LIKE US ON SOCIAL MEDIA
            </p>

            <h5 className="text-xs font-bold tracking-widest uppercase mb-3 text-white">
              SIGN UP FOR OUR NEWSLETTER
            </h5>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="flex-1 bg-white text-[#232323] text-xs px-3 py-2.5 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#3A3A3A] hover:bg-[#E59A3B] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
              >
                SUBMIT
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>Copyright &copy; 2026 Muxa Ergonomics. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-2">
            {["VISA", "Mastercard", "RuPay", "UPI", "EMI", "COD"].map((badge) => (
              <span
                key={badge}
                className="px-2.5 py-1 bg-white/10 border border-white/15 rounded text-[10px] font-bold tracking-wider text-gray-200"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
