'use client';

import { useState } from 'react';
import { toast } from 'sonner';

export default function ContactUsForm() {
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
    console.log("Submitting form...", formData);
    setLoading(true);

    try {
      console.log("Sending request to /api/contact");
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
    <section className="w-full bg-white py-16 md:py-24">
      <div className="container mx-auto max-w-[1200px] px-5 sm:px-8 md:px-10 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">

          {/* Left Column: Text Content */}
          <div className="flex flex-col space-y-8 lg:pt-4">
            <div className="space-y-3">
              <p className="text-[14px] leading-relaxed text-[#888888]" style={{ fontFamily: 'var(--font-body)' }}>
                Your dream home, a click away
              </p>
              <h2 className="text-[36px] md:text-[42px] font-medium leading-[1.2] text-[#2B2B2B] tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>
                Let Us Connect !
              </h2>
              <p className="text-[16px] md:text-[18px] text-[#888888] leading-relaxed" style={{ fontFamily: 'var(--font-body)' }}>
                Talk to our Interior Design expert!
              </p>
            </div>

            <div className="flex flex-col space-y-1">
              <a href="tel:+919429691740" className="text-[16px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 w-fit" style={{ fontFamily: 'var(--font-body)' }}>
                +91 94296 91740
              </a>
              <a href="tel:+918217312002" className="text-[16px] text-[#888888] hover:text-[#A39585] transition-colors duration-300 w-fit" style={{ fontFamily: 'var(--font-body)' }}>
                +91 82173 12002
              </a>
            </div>

            <div>
              <a href="mailto:team@spacesandstories.com" className="text-[16px] text-[#888888] hover:text-[#A39585] transition-colors duration-300" style={{ fontFamily: 'var(--font-body)' }}>
                team@spacesandstories.com
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="w-full bg-white border border-[#E8E8E8] rounded-[8px] p-6 md:p-10 shadow-[0_2px_4px_rgba(0,0,0,0.02)]">
            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 placeholder:text-[#AAAAAA]"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* Email Address Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 placeholder:text-[#AAAAAA]"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* Phone Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  Phone
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="000000000"
                  className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 placeholder:text-[#AAAAAA]"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* Property Name Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="propertyName" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  Property Name
                </label>
                <input
                  type="text"
                  id="propertyName"
                  value={formData.propertyName}
                  onChange={handleChange}
                  required
                  className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 placeholder:text-[#AAAAAA]"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* City / Town Field */}
              <div className="flex flex-col gap-2">
                <label htmlFor="city" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  City / Town
                </label>
                <input
                  type="text"
                  id="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 placeholder:text-[#AAAAAA]"
                  style={{ fontFamily: 'var(--font-body)' }}
                />
              </div>

              {/* Possession Dropdown */}
              <div className="flex flex-col gap-2">
                <label htmlFor="possession" className="text-[14px] font-semibold text-[#2B2B2B]" style={{ fontFamily: 'var(--font-body)' }}>
                  Possession
                </label>
                <div className="relative">
                  <select
                    id="possession"
                    value={formData.possession}
                    onChange={handleChange}
                    required
                    className="w-full h-[48px] px-4 rounded-[4px] border border-[#E8E8E8] bg-white text-[#2B2B2B] text-[14px] outline-none focus:border-[#A39585] focus:ring-1 focus:ring-[#A39585]/20 transition-all duration-300 appearance-none cursor-pointer invalid:text-[#AAAAAA]"
                    style={{ fontFamily: 'var(--font-body)' }}
                  >
                    <option value="" disabled hidden>Select one...</option>
                    <option value="immediate" className="text-[#2B2B2B]">Immediate</option>
                    <option value="within-3-months" className="text-[#2B2B2B]">Within 3 months</option>
                    <option value="3-6-months" className="text-[#2B2B2B]">3-6 months</option>
                    <option value="more-than-6-months" className="text-[#2B2B2B]">More than 6 months</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="#2B2B2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Submit Section */}
              <div className="flex flex-col items-start gap-4 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#A39585] hover:bg-[#8B7D73] text-white text-[14px] font-semibold uppercase tracking-[0.05em] px-8 py-3 rounded-full transition-all duration-300 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
                <div className="flex flex-col gap-1">
                  <span className="text-[13px] text-[#888888]" style={{ fontFamily: 'var(--font-body)' }}>
                    (Projects starting at ₹30 Lakhs)
                  </span>
                  <span className="text-[13px] text-[#888888]" style={{ fontFamily: 'var(--font-body)' }}>
                    (By Appointment Only)
                  </span>
                </div>
              </div>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}