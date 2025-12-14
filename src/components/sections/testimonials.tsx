"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  project: string;
  quote: string;
  image: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Payal Malhotra",
    project: "House of Hiranandani",
    quote: "We want to thank Aman and Vedika for creating the home of our dreams for us !! The design process was very detailed taking all aspects of our vision for our home in consideration and building iterations to reach the perfect design and was then executed and handed over on time. Aman was extremely patient through the design stage and invested time through the execution stage. We felt the care one looks for when creating your dream home and got a bespoke experience in engaging with Spaces and Stories as our design studio.",
    image: "https://images.unsplash.com/photo-1556910636-231a4b56c459?q=80&w=1000&auto=format&fit=crop", // Placeholder resembling the couple
    rating: 5,
  },
  {
    id: 2,
    name: "Anjesh Anand",
    project: "Prestige Elysian",
    quote: "Spaces and Stories crafted a truly elegant Interior design for my home. Purvee was our designer and she was very professional, patient and accommodating with our requests. The execution team was equally good and delivered the project on time with great finish. I would highly recommend Spaces and Stories for anyone looking for premium home interiors.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1000&auto=format&fit=crop", // Placeholder
    rating: 5,
  },
  {
    id: 3,
    name: "Nishu Barolia",
    project: "Address Makers",
    quote: "We did discussions with a few firms (designcafe, bonito). After having conversation with Spaces and Stories, we felt that they are the ones who can understand our requirements better. The design phase was very smooth. They gave us enough time to finalize the designs and also suggested good ideas. The execution was also done very professionally.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4def?q=80&w=1000&auto=format&fit=crop", // Placeholder
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, [isAnimating]);

  const prevSlide = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, [isAnimating]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500); // Match transition duration
    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-play functionality
  useEffect(() => {
    const autoplay = setInterval(() => {
      nextSlide();
    }, 8000);
    return () => clearInterval(autoplay);
  }, [nextSlide]);

  return (
    <section className="py-20 md:py-28 bg-[#f5f5f5] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-[1400px]">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#333333] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
            What Clients Have To Say!
          </h2>
          <p className="text-[#777777] text-base md:text-lg font-normal" style={{ fontFamily: 'var(--font-body)' }}>
            This Keeps Us Going :)
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-6xl mx-auto">
          {/* Navigation Arrows - Absolute on Desktop */}
          <button
            onClick={prevSlide}
            className="hidden md:flex absolute left-[-60px] top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center text-[#333333] hover:text-[#a89080] transition-colors focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={40} strokeWidth={1} />
          </button>

          <button
            onClick={nextSlide}
            className="hidden md:flex absolute right-[-60px] top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center text-[#333333] hover:text-[#a89080] transition-colors focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight size={40} strokeWidth={1} />
          </button>

          {/* Card Wrapper */}
          <div className="overflow-hidden bg-white rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] border border-[#eff0f1]">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0 flex flex-col-reverse md:flex-row min-h-[400px] md:min-h-[450px]">
                  
                  {/* Left Content */}
                  <div className="w-full md:w-3/5 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative">
                    {/* Big Quote Icon */}
                    <div className="mb-6">
                      <svg 
                        width="48" 
                        height="48" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        xmlns="http://www.w3.org/2000/svg"
                        className="text-[#dddddd]"
                      >
                         <path d="M11.5 6C11.5 6 9.5 6 8.5 8C7.5 10 9.5 11 9.5 13C9.5 15 7.5 17 5.5 17C3.5 17 2.5 15 2.5 13C2.5 9 5.5 5 11.5 6Z" fill="currentColor"/>
                         <path d="M22.5 6C22.5 6 20.5 6 19.5 8C18.5 10 20.5 11 20.5 13C20.5 15 18.5 17 16.5 17C14.5 17 13.5 15 13.5 13C13.5 9 16.5 5 22.5 6Z" fill="currentColor"/>
                      </svg>
                    </div>

                    {/* Rating */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={18} 
                          fill={i < testimonial.rating ? "#FFB800" : "none"} 
                          className={i < testimonial.rating ? "text-[#FFB800]" : "text-[#dddddd]"}
                        />
                      ))}
                    </div>

                    {/* Quote Text */}
                    <blockquote className="mb-8 relative z-10">
                      <p className="text-[#333333] text-[15px] md:text-base lg:text-[16px] leading-[1.8] font-light" style={{ fontFamily: 'var(--font-body)' }}>
                        {testimonial.quote}
                      </p>
                    </blockquote>

                    {/* Client Info */}
                    <div className="mt-auto">
                      <h4 className="text-[#333333] font-bold text-base md:text-lg mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                        {testimonial.name}
                      </h4>
                      <p className="text-[#777777] text-sm font-normal" style={{ fontFamily: 'var(--font-body)' }}>
                        {testimonial.project}
                      </p>
                    </div>
                  </div>

                  {/* Right Image */}
                  <div className="w-full md:w-2/5 relative min-h-[250px] md:min-h-full bg-[#f0f0f0]">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover grayscale"
                      sizes="(max-width: 768px) 100vw, 40vw"
                      priority={testimonial.id === 1}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Arrows */}
          <div className="flex md:hidden justify-between mt-6 px-4">
             <button
              onClick={prevSlide}
              className="w-10 h-10 flex items-center justify-center text-[#333333] border border-[#e5e5e5] rounded-full hover:bg-[#f0f0f0]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
             <button
              onClick={nextSlide}
              className="w-10 h-10 flex items-center justify-center text-[#333333] border border-[#e5e5e5] rounded-full hover:bg-[#f0f0f0]"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-3 mt-8 md:mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? "w-3 h-3 bg-[#333333]"
                    : "w-2 h-2 bg-[#dddddd] hover:bg-[#999999]"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}