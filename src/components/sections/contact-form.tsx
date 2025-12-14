'use client';

import React, { useState } from "react";
import { toast } from 'sonner';

export default function ContactForm() {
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
          inquiry_type: 'home_page',
          source: 'Website Contact Form'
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
      <div className="container mx-auto max-w-[1400px] px-5 sm:px-10 md:px-15 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Text Content */}
          <div className="flex flex-col space-y-8 pt-4">
            <div className="space-y-4">
              <p className="text-sm md:text-base text-[#777777] font-normal font-body">
                Your dream home, a click away
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-[42px] font-display font-bold text-[#333333] leading-[1.2]">
                Let Us Connect !
              </h2>
              <p className="text-base text-[#777777] font-body">
                Talk to our Interior Design expert!
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex flex-col space-y-1">
                <a
                  href="tel:+919429691740"
                  className="text-base text-[#777777] hover:text-[#a89080] transition-colors font-body"
                >
                  +91 94296 91740
                </a>
                <a
                  href="tel:+918217312002"
                  className="text-base text-[#777777] hover:text-[#a89080] transition-colors font-body"
                >
                  +91 82173 12002
                </a>
              </div>
              <div className="pt-4">
                <a
                  href="mailto:team@spacesandstories.com"
                  className="text-base text-[#777777] hover:text-[#a89080] transition-colors font-body"
                >
                  team@spacesandstories.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="w-full">
            <div className="w-full rounded-[10px] border border-[#eeeeee] bg-white p-6 md:p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
              <form className="flex flex-col space-y-5" onSubmit={handleSubmit}>
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] placeholder:text-[#aaaaaa] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] placeholder:text-[#aaaaaa] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="0000000000"
                    className="w-full rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] placeholder:text-[#aaaaaa] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors"
                  />
                </div>

                {/* Property Name */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="propertyName"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    Property Name
                  </label>
                  <input
                    type="text"
                    id="propertyName"
                    value={formData.propertyName}
                    onChange={handleChange}
                    className="w-full rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] placeholder:text-[#aaaaaa] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors"
                  />
                </div>

                {/* City / Town */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="city"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    City / Town
                  </label>
                  <input
                    type="text"
                    id="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] placeholder:text-[#aaaaaa] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors"
                  />
                </div>

                {/* Possession */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="possession"
                    className="text-sm font-semibold text-[#333333] font-body"
                  >
                    Possession
                  </label>
                  <div className="relative">
                    <select
                      id="possession"
                      value={formData.possession}
                      onChange={handleChange}
                      className="w-full appearance-none rounded-[4px] border border-[#eeeeee] bg-white px-4 py-3 text-sm text-[#333333] focus:border-[#a89080] focus:outline-none focus:ring-1 focus:ring-[#a89080] transition-colors pr-10"
                    >
                      <option value="" disabled hidden>
                        Select one...
                      </option>
                      <option value="immediate">Immediate</option>
                      <option value="3months">Within 3 Months</option>
                      <option value="6months">Within 6 Months</option>
                      <option value="more">More than 6 Months</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#333333]">
                      <svg
                        className="h-4 w-4 fill-current"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2 flex flex-col items-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto min-w-[160px] rounded-full bg-[#a89080] px-8 py-3 text-base font-semibold text-white transition-all hover:bg-[#968070] hover:shadow-lg active:scale-95 uppercase tracking-wide font-body disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting...' : 'SUBMIT'}
                  </button>
                  <p className="mt-4 text-[12px] text-[#333333] font-body text-center">
                    (Projects starting at ₹30 lakhs)
                  </p>
                  <p className="mt-1 text-[12px] text-[#333333] font-body text-center">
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