"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PORTFOLIO_DATA } from "@/lib/data";

const CATEGORIES = ["All", "Residential", "Commercial", "Hospitality"];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = activeCategory === "All"
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="container mx-auto px-5 lg:px-[60px] max-w-[1400px]">
        <div className="flex flex-wrap justify-center gap-4 mb-12 lg:mb-16">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 font-body text-[14px] md:text-[15px] font-medium tracking-wide uppercase transition-all duration-300 ${activeCategory === category
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-secondary text-foreground hover:bg-primary/10"
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filteredItems.map((item) => (
            <Link
              href={`/portfolio/${item.id}`}
              key={item.id}
              className="group cursor-pointer overflow-hidden bg-white border border-border hover:shadow-xl transition-all duration-500"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <span className="inline-block px-3 py-1 bg-primary text-xs font-medium uppercase tracking-wider mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-display text-[20px] md:text-[22px] font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[13px] text-gray-300 mb-2">{item.location}</p>
                  <p className="text-[14px] text-gray-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="p-5 group-hover:bg-secondary/50 transition-colors duration-300">
                <h3 className="font-display text-[18px] md:text-[20px] font-semibold text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-[14px] text-muted-foreground flex items-center gap-2">
                  <span className="inline-block w-1 h-1 bg-primary rounded-full"></span>
                  {item.location}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}