'use client';

import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function OurStoryHero() {
  return (
    <section className="w-full bg-[var(--color-background)] py-16 md:py-24 text-[var(--color-text-primary)]">
      {/* 
        Using the container max-width and padding defined in the high-level design
        and matching the 'container' class from globals.css 
      */}
      <div className="container mx-auto px-5 md:px-10 max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Founders Image */}
          {/* Spanning 5 columns for a balanced layout similar to the reference */}
          <div className="lg:col-span-5 w-full">
            <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] bg-[#E5E5E5] rounded-[2px] overflow-hidden shadow-sm">
              {/* 
                  Placeholder for the founders image as strict assets were not provided.
                  Styled to match the neutral aesthetic.
              */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-[var(--color-muted)] opacity-40">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-24 w-24 mb-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span className="text-sm font-medium tracking-wider uppercase">Founders Image</span>
              </div>
            </div>
          </div>

          {/* Right Column - Content & Form */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Heading */}
            {/* Using font-display (serif) as per globals for headings */}
            <h2 className="text-3xl md:text-3xl lg:text-[42px] font-[family-name:var(--font-display)] font-semibold tracking-wide uppercase mb-8 text-[var(--color-text-primary)] leading-tight">
              Our Story
            </h2>

            {/* Descriptive Text */}
            {/* Using font-body (sans-serif) as per visuals and global styles for paragraphs */}
            <div className="space-y-6 text-[15px] md:text-[16px] leading-[1.8] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
              <p>
                The story of Spaces and Stories began in 2016 with a simple idea: every home should be thoughtfully crafted with intention and care. Architect Vedika and Aman connected through their shared passion for design and craftsmanship, and together they founded Spaces and Stories to create bespoke homes.
              </p>
              <p>
                What started as a shared vision has grown into a practice dedicated to bringing this belief to life in every space we touch.
              </p>
              <p>
                People with similar ideas found their way to us—designers, craftspeople, and thinkers who believed that every home deserves individual attention and care.
              </p>
              <p>
                From the beginning, we knew that creating bespoke homes meant being involved in every step of the process. Design is only as good as its execution, so we built our practice around both—carefully considering each detail during the design phase and following through with meticulous craftsmanship during implementation.
              </p>
              <p>
                Over the years, our team has grown organically, bringing together diverse perspectives and skills that reflect the vibrant community we serve in Bangalore. Each project teaches us something new, and each family brings their own story that shapes how we approach their home.
              </p>
              <p>
                Today, we work with people who understand that their home should be as unique as they are. Whether it's a quiet reading corner that feels just right or a kitchen designed around how you actually cook and live, we believe in creating homes that feel authentically yours.
              </p>
            </div>

            {/* Closing Statement */}
            <p className="mt-8 font-bold text-[16px] font-[family-name:var(--font-body)] text-[var(--color-text-primary)]">
              At Spaces and Stories, we&apos;re crafting bespoke homes &apos;one home at a time&apos;.
            </p>

            {/* Contact Form */}
            <div className="w-full mt-12 bg-white border border-[var(--color-border)] rounded-xl p-6 md:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] max-w-xl">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1">
                  <label htmlFor="name" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="phone" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="0000000000"
                    className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px] placeholder:text-[#ccc]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="property" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    Property Name
                  </label>
                  <input
                    type="text"
                    id="property"
                    name="property"
                    className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="city" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    City / Town
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px]"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="possession" className="text-sm font-medium text-[var(--color-text-primary)] font-[family-name:var(--font-body)]">
                    Possession
                  </label>
                  <div className="relative">
                    <select
                      id="possession"
                      name="possession"
                      className="w-full h-11 px-4 border border-[#ddd] rounded-[4px] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors bg-white text-[14px] appearance-none cursor-pointer text-[#666]"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select one...
                      </option>
                      <option value="immediate">Immediate</option>
                      <option value="3-6-months">3-6 Months</option>
                      <option value="6-12-months">6-12 Months</option>
                      <option value="12-plus">12+ Months</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="bg-[var(--color-primary)] hover:bg-[var(--color-button-hover)] text-white font-semibold text-[14px] tracking-[0.05em] uppercase px-8 py-3 rounded-[4px] transition-colors duration-300 shadow-sm"
                  >
                    Submit
                  </button>
                </div>

                <div className="space-y-1 pt-2">
                  <p className="text-[13px] text-[var(--color-text-secondary)] font-[family-name:var(--font-body)]">
                    (Projects starting at ₹30 lakhs)
                  </p>
                  <p className="text-[13px] text-[var(--color-text-secondary)] font-[family-name:var(--font-body)]">
                    (By Appointment Only)
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}