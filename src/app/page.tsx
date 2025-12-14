import Navbar from "@/components/sections/navbar";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import HeroSlider from "@/components/sections/hero-slider";
import StudioIntro from "@/components/sections/studio-intro";
import PortfolioGallery from "@/components/sections/portfolio-gallery";
import FeaturedMedia from "@/components/sections/featured-media";
import OurStorySection from "@/components/sections/our-story";
import ContactForm from "@/components/sections/contact-form";
import TestimonialsSection from "@/components/sections/testimonials";
import DesignProcessSection from "@/components/sections/design-process";
import OnlineReviewsSection from "@/components/sections/online-reviews";
import WhyChooseUsSection from "@/components/sections/why-choose-us";
import ExperienceCentre from "@/components/sections/experience-centre";
import FooterAbout from "@/components/sections/footer-about";
import FooterProjects from "@/components/sections/footer-projects";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";
import { getDb } from "@/lib/db/database";

export const dynamic = "force-dynamic";

export default function Home() {
  const db = getDb();
  // Fetch active slider images sorted by order
  const sliderImages = db.prepare(`
    SELECT * FROM slider_images 
    WHERE active = 1 
    ORDER BY sort_order ASC
  `).all();

  // Transform to match HeroSlider prop format if necessary, or update HeroSlider to match DB schema
  const formattedSlides = sliderImages.map((img: any) => ({
    id: img.id,
    type: 'full', // Default to full for now, or add column for type if needed
    image: img.image_url,
    linkText: img.title,
    linkUrl: img.link_url,
    layout: 'text-left' // Default
  }));

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <SectionWrapper delay={0.1}><HeroSlider dbSlides={formattedSlides} /></SectionWrapper>
        <SectionWrapper delay={0.2}><StudioIntro /></SectionWrapper>
        <SectionWrapper><PortfolioGallery /></SectionWrapper>
        <SectionWrapper><FeaturedMedia /></SectionWrapper>
        <SectionWrapper><OurStorySection /></SectionWrapper>
        <SectionWrapper><ContactForm /></SectionWrapper>
        <SectionWrapper><TestimonialsSection /></SectionWrapper>
        <SectionWrapper><OnlineReviewsSection /></SectionWrapper>
        <SectionWrapper><DesignProcessSection /></SectionWrapper>
        <SectionWrapper><WhyChooseUsSection /></SectionWrapper>
        <SectionWrapper><ExperienceCentre /></SectionWrapper>
        <SectionWrapper><FooterProjects /></SectionWrapper>
        <SectionWrapper><FooterLinks /></SectionWrapper>
        <SectionWrapper><FooterSocial /></SectionWrapper>
      </div>
    </main>
  );
}