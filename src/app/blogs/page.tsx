import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

const ARTICLES = [
  {
    slug: "how-to-choose-ergonomic-chair",
    category: "ERGONOMICS GUIDE",
    readTime: "4 min read",
    title: "How to Choose the Right Ergonomic Chair for 10+ Hours of Work",
    excerpt:
      "Learn why lumbar curvature, Class 4 gas lifts, breathable Korean mesh, and synchro-tilt mechanisms matter for long-term spinal health.",
    image:
      "/images/chairs/ambition-high-back-ergonomic-chair-black/01-copy-of-ambition-executive-chair.png",
  },
  {
    slug: "cafe-seating-design-trends",
    category: "HOSPITALITY & CAFE",
    readTime: "3 min read",
    title: "Top Cafe & Bistro Chair Color Combinations That Boost Ambience",
    excerpt:
      "Discover how stackable virgin polypropylene chairs in Ginger, Teal Blue, and Matte Black transform modern cafes and studios.",
    image: "/images/chairs/charlie-cafe-chair-orange.jpeg",
  },
  {
    slug: "leatherette-vs-mesh-executive",
    category: "BUYING GUIDE",
    readTime: "5 min read",
    title: "Executive Leatherette vs Mesh Chairs: Which Suits Your Cabin?",
    excerpt:
      "Comparing plush high-density moulded foam leatherette leadership seats like Emperor & Marvel against breathable mesh chairs.",
    image:
      "/images/chairs/emperor-highback-leatherette-chair/01-copy-of-emperor-boss-chair-by-muxa.png",
  },
];

export default function BlogsPage() {
  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#F5F5F5] border-b border-gray-200 py-10 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-xs text-gray-500 mb-2">
            <Link href="/" className="hover:text-[#232323]">
              Home
            </Link>{" "}
            / <span className="text-[#232323] font-semibold">Blogs</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#232323]">
            Muxa Ergonomics Journal &amp; Guides
          </h1>
          <p className="text-xs sm:text-sm text-[#4E4E4E] mt-1.5 max-w-2xl">
            Posture science, workspace setup tips, and commercial seating guides
            from our design team.
          </p>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ARTICLES.map((post) => (
            <article
              key={post.slug}
              className="border border-gray-200 bg-white flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="bg-[#F6F6F6] aspect-[4/3] flex items-center justify-center p-6">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold tracking-wider uppercase">
                    <span className="text-[#E59A3B]">{post.category}</span>
                    <span className="text-gray-400 inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#232323] leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-xs text-[#4E4E4E] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <Link
                  href="/collections/all"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#232323] hover:text-[#E59A3B]"
                >
                  Shop Related Chairs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
