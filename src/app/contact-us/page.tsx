import Navbar from "@/components/sections/navbar";
import ContactUsHero from "@/components/sections/contact-us-hero";
import ContactUsTestimonials from "@/components/sections/contact-us-testimonials";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function ContactUs() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <ContactUsHero />
        <ContactUsTestimonials />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
