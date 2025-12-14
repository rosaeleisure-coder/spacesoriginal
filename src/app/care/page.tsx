"use client";

import Navbar from "@/components/sections/navbar";
import Image from "next/image";
import { CARE_IMAGES } from "@/lib/images";
import ContactUsHero from "@/components/sections/contact-us-hero";
import ContactUsTestimonials from "@/components/sections/contact-us-testimonials";
import FooterProjects from "@/components/sections/footer-projects";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function CarePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
          <Image
            src={CARE_IMAGES.careHero}
            alt="Spaces and Stories Care"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-5">
              <h1 className="font-display text-[48px] md:text-[64px] lg:text-[80px] font-bold mb-4 tracking-tight animate-fadeInUp">
                Spaces and Stories Care
              </h1>
              <p className="font-body text-[18px] md:text-[22px] max-w-3xl mx-auto animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
                Service and Warranty Program for all post-installation works
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 px-5 lg:px-[60px] max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
            <div className="space-y-6 animate-fadeInLeft">
              <h2 className="font-display text-[36px] md:text-[44px] font-bold text-foreground leading-tight">
                Protecting Your Investment
              </h2>
              <p className="font-body text-[16px] md:text-[18px] text-muted-foreground leading-relaxed">
                Spaces and Stories Care is a comprehensive Service and Warranty Program for all post-installation works,
                including all products manufactured, supplied, and installed by Spaces and Stories.
              </p>
              <p className="font-body text-[16px] md:text-[18px] text-muted-foreground leading-relaxed">
                We provide a 5-year warranty for high-quality interiors, defect-free. Our warranty assures a premier
                home design experience with multiple quality checks at every stage to ensure all products are free from
                material and manufacturing defects.
              </p>
            </div>
            <div className="relative h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-2xl animate-fadeInRight">
              <Image
                src={CARE_IMAGES.maintenance1}
                alt="Care Services"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mb-20">
            <h2 className="font-display text-[36px] md:text-[44px] font-bold text-foreground text-center mb-4">
              How It Works
            </h2>
            <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
              Our streamlined service process ensures your concerns are addressed promptly and professionally
            </p>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
              {[
                {
                  step: "01",
                  title: "Submit Your Request",
                  description: "Fill in the form below with your information and issue description. Our team will review your request immediately.",
                  icon: "📝"
                },
                {
                  step: "02",
                  title: "We Contact You",
                  description: "Our team will call you back within 48 working hours to discuss your needs and schedule a visit if required.",
                  icon: "📞"
                },
                {
                  step: "03",
                  title: "Service Delivered",
                  description: "Depending on the nature of service and applicable warranty, we'll advise if it's covered under warranty or chargeable.",
                  icon: "✅"
                }
              ].map((item, index) => (
                <div
                  key={index}
                  className="group bg-white border border-border rounded-lg p-8 hover:shadow-xl transition-all duration-500 animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-5xl mb-4">{item.icon}</div>
                  <div className="text-[#a89080] font-bold text-sm mb-2">{item.step}</div>
                  <h3 className="font-display text-[24px] font-semibold mb-3">{item.title}</h3>
                  <p className="font-body text-[15px] text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-20 bg-gradient-to-br from-[#f5f1ed] to-white p-10 lg:p-16 rounded-2xl">
            <h2 className="font-display text-[36px] md:text-[44px] font-bold text-foreground text-center mb-12">
              Service Terms
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-display text-[20px] font-semibold mb-4 text-[#a89080]">Free Service Visit</h3>
                <p className="text-muted-foreground">One complimentary service visit to your site is provided within 3 months of handover.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-display text-[20px] font-semibold mb-4 text-[#a89080]">Service Charges</h3>
                <p className="text-muted-foreground">Service, travel, and labor fee of ₹1,000 applies for snag rectifications after 3 months from handover.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-display text-[20px] font-semibold mb-4 text-[#a89080]">Service Timeline</h3>
                <p className="text-muted-foreground">Minimum timeline of 14 days for service works. Snag rectifications completed within 2-3 weeks.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-display text-[20px] font-semibold mb-4 text-[#a89080]">5-Year Warranty</h3>
                <p className="text-muted-foreground">Comprehensive warranty coverage on materials and workmanship, ensuring defect-free interiors.</p>
              </div>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="font-display text-[36px] md:text-[44px] font-bold text-foreground text-center mb-12">
              Our Care Services
            </h2>
            <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
              {[
                {
                  title: "Regular Maintenance",
                  description: "Scheduled inspections and upkeep to prevent issues before they arise. Our team ensures every element remains in perfect condition.",
                  image: CARE_IMAGES.maintenance1,
                  icon: "🛠️"
                },
                {
                  title: "Quick Response Repairs",
                  description: "Fast and efficient repair services when you need them most. Available for emergencies and routine fixes alike.",
                  image: CARE_IMAGES.maintenance2,
                  icon: "⚡"
                },
                {
                  title: "Material Warranty",
                  description: "Comprehensive warranty coverage on all materials and workmanship. Your peace of mind is our priority.",
                  image: CARE_IMAGES.warranty,
                  icon: "🛡️"
                }
              ].map((service, index) => (
                <div
                  key={index}
                  className="group bg-white border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-500 animate-fadeInUp"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-[240px] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <span className="text-4xl mb-2 block">{service.icon}</span>
                      <h3 className="font-display text-[22px] font-semibold">{service.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-body text-[15px] text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContactUsHero />
        <ContactUsTestimonials />

        <FooterProjects />
        <FooterLinks />
        <FooterSocial />
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .animate-fadeInLeft {
          animation: fadeInLeft 0.8s ease-out forwards;
        }
        .animate-fadeInRight {
          animation: fadeInRight 0.8s ease-out forwards;
        }
      `}</style>
    </main>
  );
}