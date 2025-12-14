import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function FeaturedMedia() {
  return (
    <section className="w-full bg-white py-20 pb-24 text-foreground">
      <div className="container mx-auto px-6 md:px-12 lg:px-16 max-w-[1400px]">
        {/* Section Header */}
        <div className="mb-14 text-center">
          <p className="text-sm font-normal uppercase tracking-[0.1em] text-[#999999] font-body">
            From Our Studio To The Spotlight!
          </p>
        </div>

        {/* Carousel Content */}
        <div className="relative flex items-center justify-between">
          
          {/* Left Arrow Navigation */}
          <button 
            className="hidden lg:flex absolute -left-8 xl:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center text-gray-400 hover:text-[#a89080] transition-colors duration-200"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-6 h-6" strokeWidth={1.5} />
          </button>

          {/* Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 lg:gap-x-12">
            
            {/* Card 1: Livingetc */}
            <article className="flex flex-col items-center md:items-start group cursor-pointer">
              {/* Publication Logo Placeholder */}
              <div className="h-16 w-full flex flex-col items-center justify-center mb-8">
                <div className="flex flex-col items-center leading-none text-black">
                   <span className="text-[2rem] font-bold font-sans tracking-tight" style={{ fontFamily: 'Impact, Haettenschweiler, "Arial Narrow Bold", sans-serif' }}>Livingetc</span>
                   <span className="text-[0.6rem] font-bold tracking-[0.3em] mt-1 font-sans uppercase">India</span>
                </div>
              </div>

              {/* Image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[4px] mb-6">
                 <Image 
                   src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620c5879dd8913d44713f_Fearured_20carousel_01-21.webp"
                   alt="Modern minimalist living room with warm wood tones and beige furniture"
                   fill
                   className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                   sizes="(max-width: 768px) 100vw, 50vw"
                 />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left space-y-3 px-2 md:px-0">
                <h3 className="text-[#333333] font-display text-[1.35rem] leading-[1.3] font-semibold tracking-wide md:pr-4">
                  A Warm and Stylish Family Home in Bengaluru with a Modern Minimalist Touch | Spaces and Stories Interiors
                </h3>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 text-[10px] md:text-[11px] font-medium text-[#aaaaaa] uppercase tracking-wide font-body">
                  <span>March 08, 2025</span>
                  <span className="text-[#dddddd] text-xs">|</span>
                  <span className="text-[#999999]">spacesandstories.com</span>
                </div>

                <p className="text-[#777777] font-body text-[14px] md:text-[15px] leading-[1.6] pt-1 max-w-xl mx-auto md:mx-0">
                  This space beautifully demonstrates how understated luxury can be both visually striking and yet have a comforting vibe.
                </p>
              </div>
            </article>

            {/* Card 2: ELLE DECOR */}
            <article className="flex flex-col items-center md:items-start group cursor-pointer">
              {/* Publication Logo Placeholder */}
              <div className="h-16 w-full flex flex-col items-center justify-center mb-8">
                 <div className="flex flex-col items-center leading-none text-black">
                    <span className="font-serif text-[1.8rem] font-bold tracking-[0.15em] uppercase" style={{ fontFamily: '"Bodoni MT", Didot, "Didot LT STD", "Hoefler Text", Garamond, "Times New Roman", serif' }}>ELLE</span>
                    <span className="font-serif text-[0.85rem] tracking-[0.3em] font-normal uppercase mt-1" style={{ fontFamily: '"Bodoni MT", Didot, "Didot LT STD", "Hoefler Text", Garamond, "Times New Roman", serif' }}>Decor</span>
                 </div>
              </div>

              {/* Image */}
              <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[4px] mb-6">
                 <Image 
                   src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620e249540c7e51cfb0ba_Fearured_20carousel_02-22.webp"
                   alt="Elegant dining room with wooden table, green accents, and contemporary lighting"
                   fill
                   className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                   sizes="(max-width: 768px) 100vw, 50vw"
                 />
              </div>

              {/* Text Content */}
              <div className="text-center md:text-left space-y-3 px-2 md:px-0">
                <h3 className="text-[#333333] font-display text-[1.35rem] leading-[1.3] font-semibold tracking-wide md:pr-4">
                  10 dining room ideas for your next plate to palette transformation | Spaces and Stories Interiors
                </h3>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 text-[10px] md:text-[11px] font-medium text-[#aaaaaa] uppercase tracking-wide font-body">
                  <span>August 13, 2024</span>
                  <span className="text-[#dddddd] text-xs">|</span>
                  <span className="text-[#999999]">spacesandstories.com</span>
                </div>

                <p className="text-[#777777] font-body text-[14px] md:text-[15px] leading-[1.6] pt-1 max-w-xl mx-auto md:mx-0">
                  One of the contenders of astutely minimal dining room ideas and designed by Vedika Modi and Aman Thakur of Spaces and Stories Interiors and Architecture is all about striking a balance between cozy and contemporary, modern yet organic.
                </p>
              </div>
            </article>

          </div>

          {/* Right Arrow Navigation */}
          <button 
            className="hidden lg:flex absolute -right-8 xl:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center text-gray-400 hover:text-[#a89080] transition-colors duration-200"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
}