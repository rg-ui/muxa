"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const { showToast } = useStore();

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#F5F5F5] border-b border-gray-200 py-10 px-4 sm:px-6">
        <div className="max-w-[1140px] mx-auto">
          <div className="text-xs text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#232323]">
              Home
            </Link>{" "}
            / <span className="text-[#232323] font-semibold">Contact Us</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#232323]">
            Contact Muxa Support
          </h1>
          <p className="text-xs sm:text-sm text-[#4E4E4E] mt-1.5">
            Questions about orders, warranty claims, or chair recommendations?
            We&apos;re here to help.
          </p>
        </div>
      </div>

      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-5">
          {[
            {
              Icon: Phone,
              title: "Phone & WhatsApp Support",
              detail: "+91 98765 43210",
            },
            {
              Icon: Mail,
              title: "Email Us",
              detail: "support@muxa.in",
            },
            {
              Icon: Clock,
              title: "Working Hours",
              detail: "Mon – Sat, 10:00 AM – 7:00 PM IST",
            },
            {
              Icon: MapPin,
              title: "Head Office & Dispatch Hub",
              detail: "Muxa Ergonomics, Mumbai & Delhi NCR",
            },
          ].map(({ Icon, title, detail }) => (
            <div
              key={title}
              className="flex items-start gap-4 p-4 bg-[#FAFAFA] border border-gray-100 rounded-md"
            >
              <div className="w-10 h-10 rounded bg-[#FADBB3] text-[#232323] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#232323]">
                  {title}
                </h2>
                <p className="text-sm text-[#4E4E4E] mt-0.5">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="md:col-span-7 bg-[#FAFAFA] border border-gray-200 p-6 sm:p-8 rounded-md">
          <h2 className="text-lg font-bold text-[#232323] mb-4">
            Send Us a Message
          </h2>
          {sent ? (
            <div className="py-12 text-center space-y-2">
              <CheckCircle2 className="w-12 h-12 text-[#1E8E3E] mx-auto" />
              <p className="text-base font-bold text-[#232323]">
                Message Received!
              </p>
              <p className="text-xs text-gray-500">
                Our support team will respond within 24 hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                showToast("Message sent to Muxa Support!");
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp"
                  className="bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
                />
              </div>
              <input
                type="email"
                required
                placeholder="Email Address"
                className="w-full bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                className="w-full bg-white border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:border-[#232323]"
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#232323] hover:bg-[#E59A3B] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Submit Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
