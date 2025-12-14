import Navbar from "@/components/sections/navbar";
import FaqsHeader from "@/components/sections/faqs-header";
import FaqsAccordion from "@/components/sections/faqs-accordion";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function FAQs() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <FaqsHeader />
        <FaqsAccordion />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
