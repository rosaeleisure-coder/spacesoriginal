'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    text: "We want to thank Aman and Vedika for creating the home of our dreams for us !! The design process was very detailed taking all aspects of our vision for our home in consideration and building iterations to reach the perfect design and was then executed and handed over on time. Aman was extremely patient through the design stage and invested time through the execution stage. We felt the care one looks for when creating your dream home and got a bespoke experience in engaging with Spaces and Stories as our design studio.",
    author: "Payal Malhotra",
    project: "House of Hiranandani",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop" 
  },
  {
    id: 2,
    text: "Spaces and Stories Studio transformed our apartment into a vibrant, functional space that perfectly reflects our personalities. Their attention to detail and ability to blend aesthetics with practicality is commendable. The team was professional, responsive, and a delight to work with throughout the entire renovation process.",
    author: "Rakesh Biradar",
    project: "Prestige Song of the South",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
  },
  {
    id: 3,
    text: "Working with Spaces and Stories was an absolute pleasure. They took the time to understand our lifestyle and requirements, delivering a design that exceeded our expectations. The execution was flawless, and the final outcome is a beautiful, cozy home that we love coming back to every day.",
    author: "V R Subba Rao Nimis...",
    project: "Sobha Dream Acres",
    image: "https://images.unsplash.com/photo-1484154218962-a1c002085d2f?q=80&w=2071&auto=format&fit=crop"
  }
];

export default function ContactUsTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  return (
    <section className="bg-[#F5F5F5] py-20 px-4 md:px-8 w-full overflow-hidden font-sans border-t border-[#E8E8E8]">
      <div className="container mx-auto max-w-[1200px]">
        {/* Header Section */}
        <div className="text-center mb-10 md:mb-16">
          <h2 
            className="text-[32px] md:text-[42px] font-medium text-[#2B2B2B] mb-3 md:mb-4 tracking-wide"
            style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
          >
            What Clients Have To Say!
          </h2>
          <p className="text-[#888888] text-[15px] md:text-[16px] font-normal tracking-wide">
            This Keeps Us Going :)
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative flex items-center justify-center">
          
          {/* Previous Button - Desktop */}
          <button 
            onClick={handlePrev}
            className="hidden md:flex absolute left-0 z-10 p-2 text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300 -ml-4 lg:-ml-12 focus:outline-none"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} strokeWidth={1} />
          </button>

          {/* Testimonial Card */}
          <div className="bg-white rounded-[20px] md:rounded-[30px] p-6 sm:p-8 md:p-12 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] w-full max-w-[1050px] mx-auto min-h-[500px] md:min-h-[420px] relative overflow-hidden transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-stretch h-full">
                
                {/* Text Content */}
                <div className="flex flex-col h-full order-2 lg:order-1 pt-4 lg:pt-0">
                  <div className="flex-grow">
                    {/* SVG Quote Icon */}
                    <div className="mb-6 opacity-30">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="#D4C5B9" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
                        <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V11C14.017 11.5523 13.5693 12 13.017 12H12.017V5H22.017V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM5.01697 21L5.01697 18C5.01697 16.8954 5.9124 16 7.01697 16H10.017C10.5693 16 11.017 15.5523 11.017 15V9C11.017 8.44772 10.5693 8 10.017 8H6.01697C5.46468 8 5.01697 8.44772 5.01697 9V11C5.01697 11.5523 4.56925 12 4.01697 12H3.01697V5H13.017V15C13.017 18.3137 10.3307 21 7.01697 21H5.01697Z" />
                      </svg>
                    </div>
                    
                    {/* Review Text */}
                    <div className="overflow-hidden">
                      <p className="text-[#2B2B2B] text-[14px] leading-[1.8] md:text-[15px] md:leading-[1.9] font-normal mb-8 text-justify md:text-left transition-opacity duration-500 ease-in-out">
                        {testimonials[currentIndex].text}
                      </p>
                    </div>
                  </div>

                  {/* Author Details */}
                  <div className="mt-auto pt-4 border-t border-transparent">
                    <h4 className="text-[#2B2B2B] font-bold text-[14px] md:text-[15px] mb-1 tracking-wide uppercase">
                      {testimonials[currentIndex].author}
                    </h4>
                    <p className="text-[#888888] text-[12px] md:text-[13px] tracking-normal font-normal">
                      {testimonials[currentIndex].project}
                    </p>
                  </div>
                </div>

                {/* Image Content */}
                <div className="relative h-[300px] md:h-full w-full min-h-[300px] lg:min-h-[400px] order-1 lg:order-2 rounded-[20px] overflow-hidden group">
                   <div className="absolute inset-0 bg-[#D4C5B9]/10 z-0"></div>
                   <Image 
                     src={testimonials[currentIndex].image} 
                     alt={`Testimonial for ${testimonials[currentIndex].author}`}
                     fill
                     priority
                     className="object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
                     sizes="(max-width: 768px) 100vw, 50vw"
                   />
                </div>
            </div>
          </div>

          {/* Next Button - Desktop */}
          <button 
            onClick={handleNext}
            className="hidden md:flex absolute right-0 z-10 p-2 text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300 -mr-4 lg:-mr-12 focus:outline-none"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} strokeWidth={1} />
          </button>
        </div>

        {/* Mobile Navigation Controls */}
        <div className="flex md:hidden justify-center items-center gap-8 mt-8">
           <button onClick={handlePrev} className="p-2 text-[#2B2B2B] active:text-[#A39585] transition-colors" aria-label="Previous">
             <ChevronLeft size={24} />
           </button>
           <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-[#2B2B2B]' : 'bg-[#D1D5DB]'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
           </div>
           <button onClick={handleNext} className="p-2 text-[#2B2B2B] active:text-[#A39585] transition-colors" aria-label="Next">
             <ChevronRight size={24} />
           </button>
        </div>

        {/* Desktop Pagination Dots */}
        <div className="hidden md:flex justify-center mt-12 gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-[6px] h-[6px] rounded-full transition-all duration-300 hover:bg-[#888888] ${
                index === currentIndex ? 'bg-[#2B2B2B] transform scale-125' : 'bg-[#D1D5DB]'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}