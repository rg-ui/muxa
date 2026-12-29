"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Truck, FileText, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function BulkOrdersPage() {
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useStore();

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#111318] text-white py-12 px-4 sm:px-6">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-xs text-gray-400 mb-2">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            / <span className="text-[#F5D8B1] font-semibold">Bulk Orders</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Corporate, Office &amp; Cafe Bulk Orders
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-2xl">
            Direct wholesale pricing, GST tax invoices, and dedicated dispatch
            for offices, co-working spaces, cafes, and institutions across
            India.
          </p>
        </div>
      </div>

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              Icon: Building2,
              title: "Wholesale Tier Pricing",
              desc: "Special B2B rates starting from 5+ chairs with extra savings on 25+ & 50+ units.",
            },
            {
              Icon: FileText,
              title: "100% GST Tax Invoice",
              desc: "Claim full input tax credit with compliant GST billing on every corporate order.",
            },
            {
              Icon: Truck,
              title: "Pan-India Dispatch",
              desc: "Safe palletized & boxed delivery to offices, studios, and cafes nationwide.",
            },
          ].map(({ Icon, title, desc }) => (
            <div
              key={title}
              className="p-6 bg-[#FADBB3]/40 border border-[#FADBB3] rounded-lg space-y-2"
            >
              <Icon className="w-6 h-6 text-[#E59A3B]" />
              <h2 className="text-sm font-bold text-[#232323]">{title}</h2>
              <p className="text-xs text-[#4E4E4E] leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-[#FAFAFA] border border-gray-200 p-6 sm:p-8 rounded-md">
          <h2 className="text-xl font-bold text-[#232323] mb-1">
            Request Instant Bulk Quote
          </h2>
          <p className="text-xs text-gray-500 mb-6">
            Share your requirements and our B2B team will share a custom PDF
            quote within 2 business hours.
          </p>

          {submitted ? (
            <div className="py-10 text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-[#1E8E3E] mx-auto" />
              <p className="text-base font-bold text-[#232323]">
                Bulk Quote Request Submitted!
              </p>
              <p className="text-xs text-gray-500">
                Our B2B specialist will contact you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
                showToast("Bulk quote request received!");
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name / Company Name"
                  className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number"
                  className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <select className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none">
                  <option>Ergonomic Office Chairs</option>
                  <option>Executive &amp; Leatherette Chairs</option>
                  <option>Cafe &amp; Dining Chairs</option>
                  <option>Mixed Requirement</option>
                </select>
                <input
                  type="number"
                  min={5}
                  required
                  defaultValue={15}
                  placeholder="Quantity (Min 5)"
                  className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Delivery City & Pincode"
                className="w-full bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <button
                type="submit"
                className="w-full py-3 bg-[#232323] hover:bg-[#E59A3B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Get Bulk Quote
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
