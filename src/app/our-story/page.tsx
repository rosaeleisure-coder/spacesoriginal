import Navbar from "@/components/sections/navbar";
import OurStoryHero from "@/components/sections/our-story-hero";
import OurStoryConsultationForm from "@/components/sections/our-story-consultation-form";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function OurStory() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <OurStoryHero />
        <OurStoryConsultationForm />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
