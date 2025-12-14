import React from 'react';
import Image from 'next/image';

const FEATURED_PROJECTS_ASSETS = [
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620c5879dd8913d44713f_Fearured_20carousel_01-21.webp",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620e249540c7e51cfb0ba_Fearured_20carousel_02-22.webp",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/673a2dc6be48f968893c8f51_asdfas-23.webp",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/66444fadb10a3650156287de_IMG_2738-24.webp",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/64d8f5f7692bc721afaab438_Untitled_20design_20_18__-25.webp",
  "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6509f17f74765a323202da3b_Untitled_20design-26.webp"
];

export default function FeaturedProjectsHero() {
  return (
    <section className="bg-background w-full py-20 md:py-24">
      <div className="container mx-auto px-5 md:px-10 max-w-[1200px]">
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center text-center space-y-6 mb-16">
          <button className="bg-[#A39585] text-white px-8 py-3 rounded-full text-sm font-semibold tracking-wider uppercase hover:bg-[#8B7D73] transition-colors duration-300 shadow-sm">
            Work Portfolio
          </button>
          <h1 className="font-display text-[#2B2B2B] text-4xl md:text-5xl lg:text-[56px] font-semibold leading-[1.2] tracking-wide">
            Our Featured Works
          </h1>
        </div>

        {/* Masonry Grid Section */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {FEATURED_PROJECTS_ASSETS.map((src, index) => (
            <div 
              key={index} 
              className="group relative break-inside-avoid overflow-hidden rounded-lg bg-background transform transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Image
                src={src}
                alt={`Featured interior design project ${index + 1}`}
                width={600}
                height={800}
                className="w-full h-auto object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                priority={index < 3}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}