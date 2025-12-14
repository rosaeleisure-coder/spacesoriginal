import React from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const FEATURED_PROJECTS = [
  {
    id: 1,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb176eec1b7c3dfe1b40_7-27.webp",
    title: "A Warm and Stylish Family Home in Bengaluru with a Modern Minimalist Touch | Spaces and Stories Interiors",
    date: "March 06, 2023",
    author: "spacesandstories.com",
    description: "This space beautifully demonstrates how understated luxury can be both visually striking and yet have a comforting vibe.",
    featuredIn: "Livingetc"
  },
  {
    id: 2,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb205cbaa27422b0ab3b_8-28.webp",
    title: "10 dining room ideas for your next plate to palette transformation | Spaces and Stories Interiors",
    date: "August 13, 2024",
    author: "spacesandstories.com",
    description: "One of the contenders of astutely minimal dining room ideas and designed by Vedika Modi and Aman Thakur of Spaces and Stories Interiors and Architecture is all about striking a balance.",
    featuredIn: "ELLE DECOR"
  },
  {
    id: 3,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/650a6a2f4222a61c0121b95f_Untitled_20design_20_2_-29.webp",
    title: "Embracing Wabi-Sabi: A Contemporary Lens on Traditional Aesthetics",
    date: "January 22, 2024",
    author: "spacesandstories.com",
    description: "Exploring the beauty of imperfection through a curated selection of materials and forms that bring tranquility to the living space.",
    featuredIn: "Architectural Digest"
  },
  {
    id: 4,
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb0134d51425b1938d18_6-30.webp",
    title: "Modern Elegance: Reimagining Urban Living Spaces",
    date: "November 15, 2023",
    author: "spacesandstories.com",
    description: "A deep dive into functional luxury and how modern design principles can transform compact urban apartments into spacious havens.",
    featuredIn: "GoodHomes"
  }
];

export default function FeaturedProjectsGrid() {
  return (
    <section className="bg-[#FFFFFF] dark:bg-[#FFFFFF] py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-5 md:px-10 max-w-[1280px]">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
           {/* Replicating the 'Spotlight' section header style */}
          <h2 className="font-display text-3xl md:text-[42px] leading-tight font-medium text-[#2B2B2B]">
            From Our Studio To The Spotlight!
          </h2>
          
          <div className="flex justify-center items-center gap-12 pt-4 pb-2 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
             {/* Text placeholders for brands to match layout if images are missing */}
            <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-[#2B2B2B]">
              Livingetc
              <span className="block text-[10px] uppercase font-sans tracking-widest text-[#888888] font-normal text-right -mt-1">India</span>
            </h3>
            <div className="h-8 w-px bg-gray-300" />
            <h3 className="font-display font-bold text-2xl md:text-3xl tracking-wide text-[#2B2B2B]">
              ELLE
              <span className="block text-[10px] uppercase font-sans tracking-[0.2em] font-normal text-center -mt-1">DECOR</span>
            </h3>
          </div>
        </div>

        {/* Projects Grid/Carousel */}
        <div className="relative">
          {/* Navigation Arrows - Positioning mimics the screenshot (absolute left/right of grid) */}
          <button 
            className="absolute left-[-20px] md:left-[-40px] top-1/2 -translate-y-1/2 z-10 p-2 text-gray-400 hover:text-[#A39585] transition-colors hidden xl:block"
            aria-label="Previous project"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>
          
          <button 
            className="absolute right-[-20px] md:right-[-40px] top-1/2 -translate-y-1/2 z-10 p-2 text-gray-400 hover:text-[#A39585] transition-colors hidden xl:block"
            aria-label="Next project"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>

          {/* Grid Layout - 2 Columns as requested, mimicking the visual reference */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-12 lg:gap-x-16">
            {FEATURED_PROJECTS.slice(0, 2).map((project) => (
              <article 
                key={project.id} 
                className="group flex flex-col h-full bg-transparent"
              >
                {/* Image Container */}
                <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-sm mb-6 bg-gray-100">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  {/* Subtle overlay on hover */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow space-y-3">
                  <h3 className="font-display text-[22px] leading-[1.35] text-[#2B2B2B] font-medium group-hover:text-[#A39585] transition-colors cursor-pointer">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center text-[11px] uppercase tracking-wide text-[#888888] font-sans space-x-2">
                    <span>{project.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#E8E8E8]" />
                    <span className="text-[#a39585be] lowercase">{project.author}</span>
                  </div>

                  <p className="font-body text-[15px] leading-relaxed text-[#555555] line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>

        {/* Section Footer / Next Section Preview Wrapper */}
        <div className="flex flex-col items-center mt-20 space-y-6">
          <button className="bg-[#A39585] text-white font-sans text-xs font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:bg-[#8B7D73] transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-300">
            Work Portfolio
          </button>
          
          <h2 className="font-display text-3xl md:text-[42px] font-medium text-[#2B2B2B]">
            Our Featured Works
          </h2>
        </div>
      </div>
    </section>
  );
}