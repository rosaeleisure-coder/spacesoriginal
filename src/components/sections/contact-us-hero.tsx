'use client';

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { toast } from 'sonner';

export default function ContactUsHero() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyName: '',
    city: '',
    possession: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: `Property: ${formData.propertyName}, City: ${formData.city}, Possession: ${formData.possession}`,
          inquiry_type: 'contact_us_page'
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success('Inquiry submitted successfully! We will contact you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          propertyName: '',
          city: '',
          possession: ''
        });
      } else {
        toast.error(data.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('An error occurred. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container mx-auto px-5 md:px-10 lg:px-[40px] max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column: Contact Information */}
          <div className="flex flex-col justify-center">
            <div className="mb-2">
              <span className="text-[#888888] text-[15px] font-normal font-body">
                Your dream home, a click away
              </span>
            </div>

            <h1 className="text-[36px] md:text-[42px] font-display font-medium text-[#2B2B2B] mb-2 leading-[1.2] tracking-wide">
              Let Us Connect !
            </h1>

            <p className="text-[#888888] text-[16px] font-body font-normal mb-8 leading-relaxed">
              Talk to our Interior Design expert!
            </p>

            <div className="flex flex-col space-y-1 font-body text-[#888888] text-[15px]">
              <a href="tel:+919429691740" className="hover:text-[#A39585] transition-colors duration-300 w-fit">
                +91 94296 91740
              </a>
              <a href="tel:+918217312002" className="hover:text-[#A39585] transition-colors duration-300 w-fit">
                +91 82173 12002
              </a>
            </div>

            <div className="mt-6 font-body text-[#888888] text-[15px]">
              <a href="mailto:team@spacesandstories.com" className="hover:text-[#A39585] transition-colors duration-300">
                team@spacesandstories.com
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="w-full">
            <div className="border border-[#E8E8E8] rounded-[10px] p-6 md:p-8 lg:p-10 bg-white">
              <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all placeholder-[#AAAAAA]"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all placeholder-[#AAAAAA]"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="0000000000"
                    className="w-full border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all placeholder-[#AAAAAA]"
                  />
                </div>

                {/* Property Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="propertyName" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    Property Name
                  </label>
                  <input
                    type="text"
                    id="propertyName"
                    value={formData.propertyName}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all placeholder-[#AAAAAA]"
                  />
                </div>

                {/* City / Town */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="city" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    City / Town
                  </label>
                  <input
                    type="text"
                    id="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all placeholder-[#AAAAAA]"
                  />
                </div>

                {/* Possession */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="possession" className="text-[14px] font-semibold text-[#2B2B2B] font-body">
                    Possession
                  </label>
                  <div className="relative">
                    <select
                      id="possession"
                      value={formData.possession}
                      onChange={handleChange}
                      required
                      className="w-full appearance-none border border-[#E8E8E8] rounded text-[14px] p-3 text-[#2B2B2B] focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 outline-none transition-all bg-white cursor-pointer invalid:text-[#AAAAAA]"
                    >
                      <option value="" disabled hidden>Select one...</option>
                      <option value="immediate">Immediate</option>
                      <option value="1-3months">1-3 Months</option>
                      <option value="3-6months">3-6 Months</option>
                      <option value="6plus">6+ Months</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#888888]">
                      <ChevronDown size={14} strokeWidth={2} />
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="mt-4 flex flex-col items-center gap-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-[#A39585] hover:bg-[#8B7D73] text-white text-[13px] font-bold py-3 px-10 rounded-full uppercase tracking-wider transition-colors duration-300 w-fit shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting...' : 'Submit'}
                  </button>

                  <div className="text-center font-body">
                    <p className="text-[11px] text-[#2B2B2B] font-medium leading-tight">
                      (Projects starting at ₹30 lakhs)
                    </p>
                    <p className="text-[11px] text-[#2B2B2B] font-medium leading-tight mt-1">
                      (By Appointment Only)
                    </p>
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