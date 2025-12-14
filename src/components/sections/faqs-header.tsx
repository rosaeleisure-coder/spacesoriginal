import React from 'react';
import { cn } from "@/lib/utils";

export default function FaqsHeader() {
  return (
    <section className="w-full bg-[#ffffff] py-20 border-b border-[#E8E8E8]">
      <div className="container mx-auto px-5 md:px-10">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <h1 className="font-sans text-[36px] md:text-[48px] lg:text-[56px] font-semibold uppercase tracking-[0.02em] leading-[1.2] text-[#2B2B2B]">
            Frequently Asked Questions
          </h1>
          
          <h2 className="font-sans text-[20px] md:text-[24px] lg:text-[28px] font-medium text-[#2B2B2B] opacity-80 max-w-2xl mx-auto">
            Everything you need to know about our design process
          </h2>

          <div className="w-16 h-1 bg-[#E8E8E8] mt-6 rounded-full" />
        </div>
      </div>
    </section>
  );
}