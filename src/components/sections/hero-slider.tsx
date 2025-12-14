'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const defaultSlides = [
  {
    id: 1,
    type: 'split',
    layout: 'image-left',
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/68b69d8c3b4f6ce0d45755ce_1-2.webp",
    linkText: "Featured in\nArchitectural Digest",
    linkUrl: "https://www.architecturaldigest.in/story/this-bengaluru-villa-reimagines-wabi-sabi-through-a-contemporary-lens-aantrik-studio/",
  },
  {
    id: 2,
    type: 'split',
    layout: 'text-left',
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/68bac3a466a396bc6554fefc_10_20most_20read_20_and_2-3.webp",
    linkText: "10 most read (and most beautiful) homes in August in AD India",
    linkUrl: "https://www.architecturaldigest.in/story/most-read-and-most-beautiful-homes-in-august-in-ad-india/?utm_source=instagram-stories&utm_medium=social&utm_brand=ad-in&utm_social-type=owned&fbclid=PAVERFWAMiREVleHRuA2FlbQIxMQABpxKjrgG8Sc_ioeb6Pc4j2UdgYIbP8rvu0dxt4jAUQ3c87nrnju_4LnuWoWwg_aem_0GE728u5NtSlQrMDJr6VoQ",
  },
  {
    id: 3,
    type: 'full',
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/68c10e6984571f5407e3c6c3_This_20Bengaluru_20villa_-4.webp",
    linkText: null,
    linkUrl: null,
  }
];

interface HeroSliderProps {
  dbSlides?: any[];
}

export default function HeroSlider({ dbSlides }: HeroSliderProps) {
  // Use DB slides if available and not empty, otherwise fallback to default
  const slides = (dbSlides && dbSlides.length > 0) ? dbSlides : defaultSlides;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(nextSlide, 6000);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isAutoPlaying, nextSlide]);

  return (
    <section className="relative w-full h-[600px] md:h-[700px] bg-background overflow-hidden group">
      {/* Slider Track */}
      <div
        className="flex w-full h-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className="w-full h-full flex-shrink-0 relative"
          >
            {slide.type === 'full' ? (
              <div className="w-full h-full relative">
                <Image
                  src={slide.image}
                  alt={slide.linkText || "Interior Design"}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
            ) : (
              <div className="w-full h-full flex flex-col md:flex-row bg-[#f5f5f5]">
                <div className={`
                  w-full md:w-1/2 h-1/2 md:h-full relative 
                  ${slide.layout === 'text-left' ? 'md:order-2' : 'md:order-1'}
                `}>
                  <Image
                    src={slide.image}
                    alt={slide.linkText || "Interior Showcase"}
                    fill
                    priority={index === 0}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                <div className={`
                  w-full md:w-1/2 h-1/2 md:h-full flex items-center justify-center p-8 md:p-16 lg:p-24 
                  bg-background/95 md:bg-[#f5f5f5]
                  ${slide.layout === 'text-left' ? 'md:order-1' : 'md:order-2'}
                `}>
                  <div className="relative text-center md:text-left max-w-xl">
                    <Link
                      href={slide.linkUrl || "#"}
                      className="inline-block group-hover:opacity-100"
                    >
                      <h2 className="font-display text-2xl md:text-4xl lg:text-[40px] leading-tight text-foreground hover:text-primary transition-colors duration-300 underline-offset-8 decoration-1 underline">
                        {slide.linkText?.split('\n').map((line, i) => (
                          <React.Fragment key={i}>
                            {line}
                            {i < (slide.linkText?.split('\n').length || 0) - 1 && <br />}
                          </React.Fragment>
                        ))}
                      </h2>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-between px-4 md:px-8">
        <button
          onClick={() => {
            prevSlide();
            setIsAutoPlaying(false);
          }}
          className="pointer-events-auto w-12 h-12 rounded-full flex items-center justify-center bg-white/80 hover:bg-primary hover:text-white text-foreground shadow-lg transition-all duration-300 transform hover:scale-105 opacity-0 group-hover:opacity-100"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={() => {
            nextSlide();
            setIsAutoPlaying(false);
          }}
          className="pointer-events-auto w-12 h-12 rounded-full flex items-center justify-center bg-white/80 hover:bg-primary hover:text-white text-foreground shadow-lg transition-all duration-300 transform hover:scale-105 opacity-0 group-hover:opacity-100"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-10 pointer-events-none">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`
              pointer-events-auto w-2.5 h-2.5 rounded-full transition-all duration-300 
              ${currentSlide === index
                ? 'bg-foreground scale-125'
                : 'bg-foreground/30 hover:bg-foreground/60 hover:scale-110'
              }
            `}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}