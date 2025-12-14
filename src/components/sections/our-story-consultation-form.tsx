'use client';

import React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function OurStoryConsultationForm() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container mx-auto px-5 md:px-10 lg:px-10 max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Text Content */}
          <div className="flex flex-col space-y-8 lg:pt-10">
            <div>
              <p className="text-[#2B2B2B] font-body text-[16px] mb-2">
                Your dream home, a click away
              </p>
              <h2 className="text-[42px] lg:text-[48px] font-display font-medium leading-[1.2] text-[#2B2B2B] tracking-wide mb-4">
                Let Us Connect !
              </h2>
              <p className="text-[#888888] font-body text-[15px] lg:text-[16px]">
                Talk to our Interior Design expert!
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col space-y-1">
                <a 
                  href="tel:+919429691740" 
                  className="text-[#888888] hover:text-[#A39585] transition-colors font-body text-[15px]"
                >
                  +91 94296 91740
                </a>
                <a 
                  href="tel:+918217312002" 
                  className="text-[#888888] hover:text-[#A39585] transition-colors font-body text-[15px]"
                >
                  +91 82173 12002
                </a>
              </div>
              
              <div>
                <a 
                  href="mailto:team@spacesandstories.com" 
                  className="text-[#888888] hover:text-[#A39585] transition-colors font-body text-[15px]"
                >
                  team@spacesandstories.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Consultation Form */}
          <div className="w-full max-w-[500px] lg:max-w-none mx-auto lg:mx-0">
            <div className="bg-white border border-[#E8E8E8] rounded-[10px] p-6 md:p-8 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
              <form className="flex flex-col space-y-5" onSubmit={(e) => e.preventDefault()}>
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full bg-white border border-[#E8E8E8] rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] placeholder-[#AAAAAA] focus:outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585] transition-all"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full bg-white border border-[#E8E8E8] rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] placeholder-[#AAAAAA] focus:outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585] transition-all"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="phone" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="000000000"
                    className="w-full bg-white border border-[#E8E8E8] rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] placeholder-[#AAAAAA] focus:outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585] transition-all"
                  />
                </div>

                {/* Property Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="property" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    Property Name
                  </label>
                  <input
                    type="text"
                    id="property"
                    name="property"
                    className="w-full bg-white border border-[#E8E8E8] rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] placeholder-[#AAAAAA] focus:outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585] transition-all"
                  />
                </div>

                {/* City / Town */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="city" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    City / Town
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    className="w-full bg-white border border-[#E8E8E8] rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] placeholder-[#AAAAAA] focus:outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585] transition-all"
                  />
                </div>

                {/* Possession */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="possession" className="text-[#2B2B2B] font-semibold text-[14px] font-body">
                    Possession
                  </label>
                  <div className="relative">
                    <select
                      id="possession"
                      name="possession"
                      className="w-full bg-[#F5F5F5] border-none rounded-[4px] px-4 py-3 text-[14px] text-[#2B2B2B] appearance-none cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#A39585]"
                      defaultValue=""
                    >
                      <option value="" disabled>Select one...</option>
                      <option value="immediate">Immediate</option>
                      <option value="3-months">Within 3 Months</option>
                      <option value="6-months">Within 6 Months</option>
                      <option value="1-year">More than a year</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <ChevronDown className="w-4 h-4 text-[#555555]" />
                    </div>
                  </div>
                </div>

                {/* Submit Button & Disclaimer */}
                <div className="pt-2 flex flex-col items-start space-y-3">
                  <button
                    type="submit"
                    className="bg-[#A39585] hover:bg-[#8B7D73] text-white font-semibold text-[14px] uppercase tracking-wider px-8 py-3 rounded-[24px] transition-all duration-300 w-auto"
                  >
                    Submit
                  </button>
                  
                  <div className="text-[11px] text-[#888888] font-body leading-relaxed">
                    <p>(Projects starting at ₹30 lakhs)</p>
                    <p>(By Appointment Only)</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}