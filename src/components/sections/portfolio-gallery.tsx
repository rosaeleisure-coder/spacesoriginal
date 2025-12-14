"use client";

import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_IMAGES } from "@/lib/images";

const GALLERY_ITEMS = Object.values(PORTFOLIO_IMAGES).map((image, index) => ({
  id: index + 1,
  image,
  title: `Project ${index + 1}`,
}));

export default function PortfolioGallery() {
  return (
    <section className="w-full bg-white py-12 lg:py-20">
      <div className="container mx-auto px-4 sm:px-10 lg:px-[60px] max-w-[1400px]">
        <div className="flex flex-col items-center justify-center mb-10 w-full">
          <div className="flex flex-col items-center gap-4 md:gap-6 w-full max-w-4xl text-center">
            <h2 className="font-display text-[32px] md:text-[40px] lg:text-[48px] font-bold text-foreground tracking-tight">
              Our Portfolio Gallery
            </h2>
            <p className="font-body text-[16px] md:text-[18px] text-muted-foreground max-w-2xl">
              Explore our collection of beautifully crafted spaces
            </p>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-sans text-sm font-semibold px-8 py-3 rounded-md transition-all duration-300 hover:shadow-lg"
            >
              View Full Portfolio
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-5">
          {GALLERY_ITEMS.map((item, index) => (
            <Link
              href={`/portfolio/${item.id}`}
              key={item.id}
              className="group relative block w-full aspect-square overflow-hidden bg-gray-100 rounded-sm cursor-pointer"
              style={{
                animation: `fadeInUp 0.6s ease-out forwards`,
                animationDelay: `${index * 0.05}s`,
                opacity: 0,
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-sm font-medium">{item.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}