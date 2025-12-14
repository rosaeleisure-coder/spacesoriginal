import React from 'react';
import Link from 'next/link';
import { Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';

export default function FooterLinks() {
  return (
    <footer className="bg-white border-t border-[#E8E8E8] pt-20 pb-10">
      <div className="container mx-auto px-5 lg:px-10 max-w-[1200px]">
        {/* Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8 mb-20">
          
          {/* Column 1: Page Links */}
          <div className="flex flex-col">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#2B2B2B] mb-6">
              Page Links
            </h4>
            <ul className="flex flex-col space-y-3">
              {[
                { label: 'HOME', href: '/' },
                { label: 'RESIDENTIAL', href: '/residential' },
                { label: 'COMMERCIAL', href: '/commercial' },
                { label: 'BLOGS', href: '/blogs' },
                { label: 'PRIVACY POLICIES', href: '/privacy-policy' },
                { label: 'TERMS AND CONDITIONS', href: '/terms' },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[13px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 uppercase tracking-wider block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Address */}
          <div className="flex flex-col">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#2B2B2B] mb-6">
              Address
            </h4>
            <div className="flex flex-col space-y-3 text-[13px] text-[#888888] tracking-wider">
              <p className="leading-relaxed">
                HSR Layout,<br />
                Bangalore
              </p>
              <div className="flex flex-col space-y-3 pt-2">
                <a 
                  href="tel:+919429691740" 
                  className="hover:text-[#A39585] transition-colors duration-300 block"
                >
                  +91 94296 91740
                </a>
                <a 
                  href="tel:+918217312002" 
                  className="hover:text-[#A39585] transition-colors duration-300 block"
                >
                  +91 82173 12002
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Connect With Us */}
          <div className="flex flex-col">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#2B2B2B] mb-6">
              Connect With Us
            </h4>
            <ul className="flex flex-col space-y-3">
              {[
                { label: 'CONTACT US', href: '/contact-us' },
                { label: 'BOOK DESIGN CONSULTATION', href: '/consultation' },
                { label: 'PARTNER WITH US', href: '/partner' },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[13px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 uppercase tracking-wider block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <span className="text-[13px] text-[#888888] uppercase tracking-wider block mb-3">EMAIL US :</span>
                <div className="flex flex-col space-y-3">
                  <a 
                    href="mailto:team@spacesandstories.com" 
                    className="text-[13px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 tracking-wider block"
                  >
                    team@spacesandstories.com
                  </a>
                  <a 
                    href="mailto:apply.aantrik@gmail.com" 
                    className="text-[13px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 tracking-wider block"
                  >
                    apply.aantrik@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Team */}
          <div className="flex flex-col">
            <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-[#2B2B2B] mb-6">
              Team
            </h4>
            <ul className="flex flex-col space-y-3">
              {[
                { label: 'DASHBOARD', href: '/dashboard' },
                { label: 'CATALOGUES', href: '/catalogues' },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="text-[13px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 uppercase tracking-wider block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Social Icons */}
        <div className="flex justify-center items-center gap-10">
          <a
            href="https://www.instagram.com/spacesandstories.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300"
            aria-label="Instagram"
          >
            <Instagram size={20} className="stroke-[1.5]" />
          </a>
          <a
            href="https://www.youtube.com/channel/UC8cBXJ5RKIdJy2-naeTD9xA"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300"
            aria-label="YouTube"
          >
            <Youtube size={24} className="stroke-[1.5]" />
          </a>
          <a
            href="https://www.facebook.com/spacesandstories.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300"
            aria-label="Facebook"
          >
            <Facebook size={20} className="stroke-[1.5]" />
          </a>
          <a
            href="https://www.linkedin.com/company/designbrahma/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2B2B2B] hover:text-[#A39585] transition-colors duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} className="stroke-[1.5]" />
          </a>
        </div>
      </div>
    </footer>
  );
}