'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

function classNames(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(' ');
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={classNames(
        "fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 bg-[var(--color-background)] border-b border-[var(--color-border)]",
        scrolled ? "shadow-[0_2px_8px_rgba(0,0,0,0.08)] py-2" : "py-4 md:py-5"
      )}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-[60px]">
        <div className="flex items-center justify-between h-[50px] md:h-[60px]">

          <div className="flex-shrink-0 relative z-50">
            <Link href="/" aria-label="home" className="block relative h-auto w-[140px] md:w-[175px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/659b97f734f8cfe5327fd196_aantrik_20logo_20-1.png"
                alt="Spaces and Stories Logo"
                width={175}
                height={45}
                priority
                className="w-full h-auto object-contain"
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link
              href="/"
              className="text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] hover:text-[#a89080] transition-colors duration-200"
            >
              Home
            </Link>

            <div className="relative group">
              <button
                className="flex items-center gap-1 text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] group-hover:text-[#a89080] transition-colors duration-200 cursor-pointer py-2 focus:outline-none"
                aria-haspopup="true"
              >
                Portfolio
                <ChevronDown className="w-3.5 h-3.5 mt-0.5 text-[#333] group-hover:text-[#a89080] transition-transform duration-200 group-hover:-rotate-180" />
              </button>

              <div className="absolute top-full left-0 mt-1 w-[200px] bg-white border border-[#F0F0F0] rounded shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left flex flex-col py-2">
                <Link href="/portfolio" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  Residential
                </Link>
                <Link href="/portfolio" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  Commercial
                </Link>
                <Link href="/portfolio" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  Architecture
                </Link>
              </div>
            </div>

            <Link
              href="/our-story"
              className="text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] hover:text-[#a89080] transition-colors duration-200"
            >
              Our Story
            </Link>

            <Link
              href="/join-our-team"
              className="text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] hover:text-[#a89080] transition-colors duration-200 whitespace-nowrap"
            >
              We are hiring!
            </Link>

            <Link
              href="/our-featured-projects"
              className="text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] hover:text-[#a89080] transition-colors duration-200"
            >
              Featured
            </Link>

            <Link
              href="/contact-us"
              className="text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] hover:text-[#a89080] transition-colors duration-200 whitespace-nowrap"
            >
              Contact Us
            </Link>

            <div className="relative group">
              <button
                className="flex items-center gap-1 text-[15px] xl:text-[16px] font-normal text-[var(--color-foreground)] group-hover:text-[#a89080] transition-colors duration-200 cursor-pointer py-2 focus:outline-none"
              >
                More
                <ChevronDown className="w-3.5 h-3.5 mt-0.5 text-[#333] group-hover:text-[#a89080] transition-transform duration-200 group-hover:-rotate-180" />
              </button>

              <div className="absolute top-full left-[-50px] mt-1 w-[200px] bg-white border border-[#F0F0F0] rounded shadow-[0_4px_12px_rgba(0,0,0,0.1)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left flex flex-col py-2">
                <Link href="/all-blogs" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  Blogs
                </Link>
                <Link href="/care" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  Spaces and Stories Care
                </Link>
                <Link href="/faqs" className="block px-6 py-2.5 text-[14px] text-[#333] hover:text-[#a89080] hover:bg-gray-50 transition-colors uppercase tracking-wide font-medium">
                  FAQ's
                </Link>
              </div>
            </div>

            <Link
              href="/book-consultation"
              className="ml-2 inline-flex items-center justify-center px-8 py-3 bg-[#a89080] hover:bg-[#9A7A6F] text-white text-[15px] font-semibold rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-[0_2px_6px_rgba(168,144,128,0.25)] whitespace-nowrap"
            >
              Consult Now
            </Link>
          </div>

          <div className="lg:hidden flex items-center z-50">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-[#333] hover:text-[#a89080] focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </div>

      <div
        className={classNames(
          "fixed inset-0 z-40 bg-white lg:hidden transition-opacity duration-300 ease-in-out flex flex-col pt-[100px] px-6 pb-10 overflow-y-auto",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="flex flex-col gap-1 text-[18px] font-medium text-[#333]">

          <Link href="/" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            Home
          </Link>

          <div className="border-b border-gray-100">
            <button
              onClick={() => setIsPortfolioOpen(!isPortfolioOpen)}
              className="w-full py-4 flex items-center justify-between hover:text-[#a89080] focus:outline-none"
            >
              Portfolio
              <ChevronDown className={classNames("w-5 h-5 transition-transform duration-200", isPortfolioOpen ? "rotate-180 text-[#a89080]" : "")} />
            </button>
            <div
              className={classNames(
                "overflow-hidden transition-all duration-300 ease-in-out bg-gray-50",
                isPortfolioOpen ? "max-h-[200px]" : "max-h-0"
              )}
            >
              <Link href="/portfolio" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                Residential
              </Link>
              <Link href="/portfolio" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                Commercial
              </Link>
              <Link href="/portfolio" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                Architecture
              </Link>
            </div>
          </div>

          <Link href="/our-story" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            Our Story
          </Link>

          <Link href="/join-our-team" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            Career
          </Link>

          <Link href="/join-our-team" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            We are hiring!
          </Link>

          <Link href="/our-featured-projects" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            Featured
          </Link>

          <Link href="/contact-us" onClick={toggleMobileMenu} className="py-4 border-b border-gray-100 hover:text-[#a89080]">
            Contact us
          </Link>

          <div className="border-b border-gray-100">
            <button
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className="w-full py-4 flex items-center justify-between hover:text-[#a89080] focus:outline-none"
            >
              More
              <ChevronDown className={classNames("w-5 h-5 transition-transform duration-200", isMoreOpen ? "rotate-180 text-[#a89080]" : "")} />
            </button>
            <div
              className={classNames(
                "overflow-hidden transition-all duration-300 ease-in-out bg-gray-50",
                isMoreOpen ? "max-h-[200px]" : "max-h-0"
              )}
            >
              <Link href="/all-blogs" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                Blogs
              </Link>
              <Link href="/care" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                Spaces and Stories Care
              </Link>
              <Link href="/faqs" onClick={toggleMobileMenu} className="block px-5 py-3 text-[16px] text-gray-600 hover:text-[#a89080]">
                FAQ's
              </Link>
            </div>
          </div>

          <div className="pt-8">
            <Link
              href="/book-consultation"
              onClick={toggleMobileMenu}
              className="flex items-center justify-center w-full px-8 py-4 bg-[#a89080] hover:bg-[#9A7A6F] text-white text-[16px] font-bold tracking-widest uppercase rounded-md transition-colors duration-200"
            >
              Consult Now
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
