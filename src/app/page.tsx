"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Award,
  Users,
  ThumbsUp,
  Armchair,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import {
  getAllProducts,
  COLLECTIONS,
  formatINRCompact,
} from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";

const HERO_SLIDES = [
  {
    title: "India's Finest Ergonomic Mesh Office Chair",
    ctaText: "Live Now",
    ctaHref: "/collections/ergonomic-office-chairs",
    pills: ["4D Lumbar", "Class 4 Gas Lift", "3 Yrs Warranty"],
    image:
      "/images/chairs/ambition-high-back-ergonomic-chair-black/01-copy-of-ambition-executive-chair.png",
  },
  {
    title: "Emperor High Back Executive Leatherette",
    ctaText: "Live Now",
    ctaHref: "/collections/executive-leatherette",
    pills: ["Plush Leatherette", "135° Recline", "Moulded Foam"],
    image:
      "/images/chairs/emperor-highback-leatherette-chair/01-copy-of-emperor-boss-chair-by-muxa.png",
  },
  {
    title: "Marvel CEO Series Built For Leadership",
    ctaText: "Live Now",
    ctaHref: "/collections/executive-leatherette",
    pills: ["High Back", "Chrome Base", "BIFMA Certified"],
    image:
      "/images/chairs/marvel-ceo-leatherette-office-chair-grey/01-copy-of-marvel-best-office-chair.png",
  },
  {
    title: "Charlie Designer Cafe Chairs In 10+ Shades",
    ctaText: "Live Now",
    ctaHref: "/collections/cafe-dining-chairs",
    pills: ["Stackable", "10+ Colors", "Bulk B2B Rates"],
    image: "/images/chairs/charlie-cafe-chair-orange.jpeg",
  },
  {
    title: "Aura Mid-Back Work From Home Essential",
    ctaText: "Live Now",
    ctaHref: "/collections/ergonomic-office-chairs",
    pills: ["Breathable Mesh", "Synchro Tilt", "30-Day Return"],
    image:
      "/images/chairs/aura-ergonomic-midback-office-chair-black/01-copy-of-aura-ergonomic-home-office-chair-by-muxa.png",
  },
  {
    title: "Camry Executive Lounge & Cabin Seating",
    ctaText: "Live Now",
    ctaHref: "/collections/executive-leatherette",
    pills: ["Soft Cushion", "Padded Arms", "Pan-India Delivery"],
    image:
      "/images/chairs/camry-i-high-back-leatherette-chair/01-new-catlouge-original-24-png-3f79af6f.png",
  },
];

const BESTSELLER_TABS = [
  { id: "Ergonomic Office Chairs", label: "Ergonomic Chairs" },
  { id: "Executive & Leatherette", label: "Executive & Leatherette" },
  { id: "Cafe & Dining Chairs", label: "Cafe & Dining" },
];

export default function HomePage() {
  const allProducts = getAllProducts();
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeTab, setActiveTab] = useState(BESTSELLER_TABS[0].id);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [bulkSent, setBulkSent] = useState(false);
  const { showToast } = useStore();

  const currentSlide = HERO_SLIDES[heroIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const tabProducts = allProducts.filter((p) => p.collection === activeTab);
  const visibleBestsellers = tabProducts.slice(
    carouselOffset,
    carouselOffset + 4
  );
  if (visibleBestsellers.length < 4 && tabProducts.length >= 4) {
    visibleBestsellers.push(
      ...tabProducts.slice(0, 4 - visibleBestsellers.length)
    );
  }

  const trendingProducts = [
    ...allProducts
      .filter((p) => p.collection === "Ergonomic Office Chairs")
      .slice(0, 2),
    ...allProducts
      .filter((p) => p.collection === "Executive & Leatherette")
      .slice(0, 2),
    ...allProducts
      .filter((p) => p.collection === "Cafe & Dining Chairs")
      .slice(0, 1),
  ];

  return (
    <div className="bg-white text-[#232323]">
      {/* 1. HERO CAROUSEL (EXACT GREENSOUL-STYLE CENTERED STUDIO SLIDER) */}
      <section
        className="relative w-full bg-[#242528] text-white overflow-hidden"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 72px), radial-gradient(circle at 50% 62%, rgba(255,255,255,0.12), rgba(18,19,22,0.92) 70%)",
        }}
      >
        <div className="max-w-[1100px] mx-auto px-4 sm:px-10 pt-8 sm:pt-12 pb-14 sm:pb-16 flex flex-col items-center text-center min-h-[460px] sm:min-h-[540px] justify-between">
          <div className="space-y-3 sm:space-y-4 z-10 max-w-2xl">
            <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-white">
              {currentSlide.title}
            </h1>

            <div>
              <Link
                href={currentSlide.ctaHref}
                className="inline-flex items-center gap-1.5 text-base sm:text-xl font-bold text-white hover:text-[#F5D8B1] transition-colors"
              >
                <span>{currentSlide.ctaText}</span>
                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1">
              {currentSlide.pills.map((pill) => (
                <span
                  key={pill}
                  className="text-[11px] sm:text-xs font-medium px-3.5 sm:px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mt-4 sm:mt-6 flex items-center justify-center w-full">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="relative z-10 max-h-[250px] sm:max-h-[330px] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.65)] transition-all duration-300"
            />
          </div>
        </div>

        {/* Left / Right Circular White Arrows */}
        <button
          type="button"
          onClick={() =>
            setHeroIdx(
              (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
            )
          }
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#232323] items-center justify-center shadow-md z-20"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#232323] items-center justify-center shadow-md z-20"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Bottom Frosted Pill Dot Pagination (matching GreenSoul mobile & desktop) */}
        <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/25 backdrop-blur-md px-3.5 py-1.5 rounded-full z-20">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setHeroIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all border ${
                heroIdx === idx
                  ? "bg-white border-white scale-110"
                  : "bg-transparent border-white/80 hover:border-white"
              }`}
            />
          ))}
        </div>
      </section>

      {/* 2. MARKETPLACE SOCIAL PROOF STRIP */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="max-w-[1140px] mx-auto px-4 text-center">
          <h2 className="text-lg sm:text-2xl font-bold text-[#232323] mb-7">
            India&apos;s Leading Ergonomic &amp; Cafe Seating Brand
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { name: "Amazon", reviews: "55,000+ Reviews" },
              { name: "Flipkart", reviews: "30,000+ Reviews" },
              { name: "Muxa Direct & B2B", reviews: "15,000+ Orders" },
            ].map((item) => (
              <div
                key={item.name}
                className="flex flex-col items-center justify-center py-4 px-6 bg-[#FAFAFA] border border-gray-100 rounded-md"
              >
                <span className="text-base font-extrabold tracking-wide text-[#232323]">
                  {item.name}
                </span>
                <div className="flex items-center gap-1 my-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="w-4 h-4 fill-[#F5B400] text-[#F5B400]"
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#4E4E4E]">
                  {item.reviews}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BESTSELLERS IN (TABBED PRODUCT CAROUSEL) */}
      <section id="bestsellers" className="py-14 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#232323] mb-6">
            Bestsellers In
          </h2>

          {/* Pill Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
            {BESTSELLER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setCarouselOffset(0);
                  }}
                  className={`px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors border ${
                    active
                      ? "bg-black text-white border-black"
                      : "bg-white text-[#232323] border-gray-300 hover:border-[#232323]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 4-Column Product Carousel (2-col on mobile) */}
          <div className="relative">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
              {visibleBestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {tabProducts.length > 4 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setCarouselOffset((prev) =>
                      prev - 4 < 0
                        ? Math.max(0, tabProducts.length - 4)
                        : prev - 4
                    )
                  }
                  aria-label="Previous bestsellers"
                  className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center hover:bg-gray-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setCarouselOffset((prev) =>
                      prev + 4 >= tabProducts.length ? 0 : prev + 4
                    )
                  }
                  aria-label="Next bestsellers"
                  className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center hover:bg-gray-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/collections/all"
              className="inline-block border border-[#232323] px-8 py-2.5 text-xs font-bold uppercase tracking-wider text-[#232323] hover:bg-[#232323] hover:text-white transition-colors"
            >
              View All {allProducts.length} Chairs
            </Link>
          </div>
        </div>
      </section>

      {/* 4. UNVEILING OUR CURATED COLLECTION */}
      <section className="py-12 bg-[#FAFAFA]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#232323] mb-9">
            Unveiling Our Curated Collection
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group block text-center"
              >
                <div className="aspect-square bg-white border border-gray-100 rounded-md overflow-hidden flex items-center justify-center p-4 mb-3 shadow-sm group-hover:shadow-md transition-shadow">
                  <img
                    src={col.image}
                    alt={col.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#232323] group-hover:text-[#E59A3B] transition-colors">
                  {col.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TRENDING PRODUCTS (HORIZONTAL SNAP ON MOBILE, 5-COL ON DESKTOP) */}
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#232323] mb-6 sm:mb-9">
            Trending Products
          </h2>
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-3 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4 sm:overflow-visible">
            {trendingProducts.map((p, idx) => {
              const tags = [
                "SILENT TILT",
                "HIGH BACK MESH",
                "PLUSH LEATHER",
                "CEO SERIES",
                "10+ COLORS",
              ];
              return (
                <Link
                  key={p.id}
                  href={`/products/${p.slug}`}
                  className="group block w-[44vw] shrink-0 snap-start sm:w-auto"
                >
                  <div className="relative aspect-[9/14] rounded-lg overflow-hidden bg-gradient-to-b from-[#1C1F26] to-[#2B303A] p-4 flex flex-col justify-between">
                    <span className="self-start bg-[#F5D8B1] text-[#232323] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                      {tags[idx % tags.length]}
                    </span>
                    <img
                      src={p.variants[0]?.images[0]}
                      alt={p.title}
                      loading="lazy"
                      className="max-h-[65%] w-auto mx-auto object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="text-[10px] text-white/70 uppercase tracking-widest text-center">
                      Muxa Featured
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xs font-bold text-[#232323] truncate group-hover:text-[#E59A3B]">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs font-bold text-[#232323]">
                      {formatINRCompact(p.price)}
                    </span>
                    <span className="text-[11px] text-gray-400 line-through">
                      {formatINRCompact(p.mrp)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. SPLIT FEATURE PROMO BANNER */}
      <section className="py-10 bg-[#F8F8F8]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 bg-white shadow-sm overflow-hidden">
          <div className="p-8 sm:p-14 flex flex-col justify-center items-start space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E59A3B]">
              WORK FROM HOME &amp; OFFICE
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#232323] leading-snug">
              The All-In-One Ergonomic Chair For Every Need
            </h2>
            <p className="text-sm text-[#4E4E4E] leading-relaxed">
              From breathable Korean mesh backrests to multi-lock tilt
              mechanisms, Muxa chairs adapt to your posture so you stay
              productive without back strain.
            </p>
            <Link
              href="/collections/ergonomic-office-chairs"
              className="mt-2 inline-block bg-black hover:bg-[#E59A3B] text-white text-xs font-bold uppercase tracking-wider px-8 py-3.5 transition-colors"
            >
              SHOP NOW
            </Link>
          </div>
          <div className="bg-[#EFEFEF] flex items-center justify-center p-8 min-h-[320px]">
            <img
              src="/images/chairs/aura-ergonomic-midback-office-chair-black/01-copy-of-aura-ergonomic-home-office-chair-by-muxa.png"
              alt="Muxa Ergonomic Office Chair"
              className="max-h-[320px] object-contain"
            />
          </div>
        </div>
      </section>

      {/* 7. FULL-WIDTH DARK EXECUTIVE PROMO BANNER */}
      <section className="bg-[#111318] text-white py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 items-center gap-8">
          <div className="md:col-span-6 space-y-4">
            <div className="inline-block bg-white text-[#111318] px-5 py-2 -skew-x-6 font-display font-bold text-sm sm:text-base tracking-wider uppercase">
              EXPLORE OUR EXECUTIVE RANGE
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
              Leadership Seating With Signature Lumbar Support
            </h2>
            <p className="text-sm text-gray-300 max-w-lg">
              Crafted with high-density moulded foam, plush leatherette, and
              heavy-duty chrome bases for boardrooms and home studios.
            </p>
            <Link
              href="/collections/executive-leatherette"
              className="inline-flex items-center gap-2 bg-[#0A55B5] hover:bg-[#084494] text-white text-xs font-bold uppercase tracking-wider px-7 py-3.5 rounded-full transition-colors"
            >
              Explore Executive Chairs <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="md:col-span-6 flex items-center justify-center">
            <img
              src="/images/chairs/marvel-ceo-leatherette-office-chair-grey/01-copy-of-marvel-best-office-chair.png"
              alt="Muxa Marvel CEO Leatherette Chair"
              className="max-h-[340px] object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE US ? (4 PEACH CARDS) */}
      <section id="why-choose-us" className="py-16 bg-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-bold text-[#232323]">
              Why <span className="text-[#E59A3B]">choose</span> us ?
            </h2>
            <p className="text-sm text-[#4E4E4E] mt-2">
              Trusted by workspaces, cafes, and over 1,00,000+ happy customers
              across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6">
            {[
              {
                Icon: Award,
                title: "BIFMA Certified",
                desc: "Class 4 hydraulic gas lifts & heavy-duty bases tested for long-term durability.",
              },
              {
                Icon: Users,
                title: "Customers Love Us",
                desc: "30-day easy return policy & dedicated pan-India customer support.",
              },
              {
                Icon: ThumbsUp,
                title: "4.6+ Star Rating",
                desc: "Consistently rated 4.5+ stars across ergonomic, executive, and cafe lines.",
              },
              {
                Icon: Armchair,
                title: "Ergonomics For Comfort",
                desc: "Scientifically contoured lumbar & neck support for 12+ hour workdays.",
              },
            ].map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="relative bg-[#FADBB3] rounded-xl p-6 pt-9 text-left"
              >
                <div className="absolute -top-5 left-5 w-11 h-11 rounded-lg bg-[#E59A3B] text-white flex items-center justify-center shadow-md">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#232323] mb-2">
                  {title}
                </h3>
                <p className="text-xs text-[#4E4E4E] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. MUXA IS INDIA'S CHOICE (TESTIMONIALS) */}
      <section className="py-14 bg-[#FAFAFA]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#E59A3B] mb-10">
            Muxa Is India&apos;s Choice
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Aarav Mehta",
                role: "Product Designer, Bengaluru",
                quote:
                  "Switched our entire design studio to Muxa Ambition High Back chairs. Zero lower-back fatigue even after 10-hour sprints.",
                initials: "AM",
              },
              {
                name: "Priya Nair",
                role: "Cafe Founder, Mumbai",
                quote:
                  "Ordered 40 Charlie & Bliss Cafe Chairs in 4 colors. The finish, sturdiness, and stackability exceeded our expectations.",
                initials: "PN",
              },
              {
                name: "Rohan Kapoor",
                role: "Tech Lead, Gurugram",
                quote:
                  "The Emperor Leatherette Chair feels like a luxury executive seat at half the retail showroom price. Delivery was super quick.",
                initials: "RK",
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex gap-4 items-start"
              >
                <div className="w-12 h-12 rounded-full bg-[#232323] text-[#F5D8B1] font-bold flex items-center justify-center shrink-0">
                  {t.initials}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#232323]">{t.name}</h3>
                  <p className="text-[11px] text-gray-500 mb-1.5">{t.role}</p>
                  <div className="flex items-center gap-0.5 mb-2">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-[#F5B400] text-[#F5B400]"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#4E4E4E] leading-relaxed">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BULK & CORPORATE CTA */}
      <section className="py-10 bg-white border-t border-gray-100">
        <div className="max-w-[920px] mx-auto px-4 text-center space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-[#232323]">
            Furnishing an Office, Studio, or Cafe?
          </h2>
          <p className="text-xs sm:text-sm text-[#4E4E4E]">
            Get exclusive wholesale &amp; bulk GST billing rates on orders of 5+
            chairs.
          </p>
          <div className="pt-1">
            <Link
              href="/bulk-orders"
              className="inline-block bg-[#232323] hover:bg-[#E59A3B] text-white text-xs font-bold uppercase tracking-wider px-8 py-3 transition-colors"
            >
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 11. SEO BRAND STORY BLOCK */}
      <section id="our-story" className="py-12 bg-[#F5F5F5] text-[#4E4E4E]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 space-y-5 text-xs sm:text-[13px] leading-relaxed">
          <h2 className="text-xl font-bold text-[#232323]">
            Buy Ergonomic, Executive &amp; Cafe Chairs Online at Muxa
          </h2>
          <div>
            <h3 className="text-sm font-bold text-[#232323] mb-1">
              Who We Are
            </h3>
            <p>
              Muxa Ergonomics is dedicated to transforming workspaces, home
              offices, and hospitality venues across India with thoughtfully
              engineered seating. Whether you need a breathable high-back mesh
              chair for 12-hour coding sessions, an executive leatherette chair
              for your cabin, or vibrant stackable chairs for a bustling cafe,
              Muxa combines durability with direct-from-factory value.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#232323] mb-1">
              Why We Do What We Do
            </h3>
            <p>
              Poor posture shouldn&apos;t be the cost of hard work. Every Muxa
              ergonomic chair is built around contoured lumbar geometry,
              high-density moulded foam, and BIFMA-certified Class 4 hydraulics
              so your spine stays supported all day long.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
