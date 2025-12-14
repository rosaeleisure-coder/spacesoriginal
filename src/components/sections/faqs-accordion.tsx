'use client'

import React, { useState, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const faqs: FaqItem[] = [
  {
    question: "What differentiates Spaces and Stories from other interior design studios?",
    answer: "Spaces and Stories stands out through our 'Live By Design' philosophy, combining bespoke craftsmanship with modern functionality. We offer a hybrid interior model, premium materials with a 5-year warranty, and a transparent, design-first approach that prioritizes your vision over standardization."
  },
  {
    question: "How long does a typical residential interior project take?",
    answer: "Project timelines vary by scope and size. A comprehensive residential detailed project typically takes between 45 to 60 days from the final design sign-off to handover. We follow a structured process involving Ideation, Visualization, Production, and Installation to ensure timely and precise delivery."
  },
  {
    question: "Do you offer consultation for budget planning?",
    answer: "Yes, we believe in complete transparency. During our initial consultation, we discuss your requirements and provide a realistic ballpark estimate. We work collaboratively to create a design that maximizes value and aesthetics within your planned budget."
  },
  {
    question: "Can I visit an Experience Centre to see your work?",
    answer: "Absolutely. We invite you to visit our Experience Centre in HSR Layout, Bangalore. It is the best way to touch and feel our premium finishes, explore various material options, and understand our quality benchmark and craftsmanship firsthand."
  },
  {
    question: "Do you undertake renovation projects for older homes?",
    answer: "Yes, we specialize in transforming spaces. Whether it is a new apartment or an ancestral home renovation, our team of architects and designers can reimagine your space to blend contemporary comfort with the building's original charm."
  },
  {
    question: "What is your warranty policy?",
    answer: "We provide a comprehensive 5-year warranty on all our modular products against manufacturing defects. For other materials, fittings, and appliances, standard manufacturer warranties apply. We also offer dedicated Spaces and Stories Care support post-handover."
  }
];

export default function FaqsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#F5F5F5] py-16 md:py-20 lg:py-24">
      <div className="container">
        <div className="flex flex-col items-center mb-10 md:mb-14">
          <h2 className="text-center mb-4 text-[#2B2B2B]">FAQ's</h2>
          <div className="w-16 h-[2px] bg-[#A39585] mb-6 rounded-full opacity-80"></div>
          <p className="text-center text-[#888888] max-w-2xl text-[15px] md:text-base leading-relaxed font-normal">
            Everything you need to know about crafting your dream home with Spaces and Stories.
          </p>
        </div>

        <div className="max-w-[840px] mx-auto bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#E8E8E8] overflow-hidden">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-[#E8E8E8] last:border-b-0">
              <AccordionItem
                item={faq}
                isOpen={openIndex === index}
                onToggle={() => toggleAccordion(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AccordionItem({ item, isOpen, onToggle }: { item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-white">
      <button
        onClick={onToggle}
        className={`w-full flex items-center justify-between p-5 md:p-6 text-left transition-colors duration-300 group ${isOpen ? 'bg-[#FAFAFA]' : 'bg-white hover:bg-[#FAFAFA]'}`}
        aria-expanded={isOpen}
      >
        <span 
          className={`text-[16px] md:text-[18px] font-medium transition-colors duration-300 pr-4 font-sans ${isOpen ? 'text-[#A39585]' : 'text-[#2B2B2B] group-hover:text-[#4A4A4A]'}`}
        >
          {item.question}
        </span>
        <span 
          className={`flex items-center justify-center w-8 h-8 rounded-full border transition-all duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 border-[#A39585] text-[#A39585] bg-white' : 'rotate-0 border-transparent text-[#A39585] bg-[#F5F5F5] group-hover:bg-[#EBEBEB]'}`}
        >
          <ChevronDown className="w-5 h-5" strokeWidth={2} />
        </span>
      </button>

      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ height: isOpen ? contentRef.current?.scrollHeight : 0 }}
      >
        <div ref={contentRef} className="bg-[#FAFAFA] px-5 md:px-6 pb-6 pt-0 border-t border-transparent">
          <p className="text-[#555555] text-[15px] leading-7 font-sans">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}