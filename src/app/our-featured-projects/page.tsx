import Navbar from "@/components/sections/navbar";
import FeaturedProjectsHero from "@/components/sections/featured-projects-hero";
import FeaturedProjectsGrid from "@/components/sections/featured-projects-grid";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function FeaturedProjects() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <FeaturedProjectsHero />
        <FeaturedProjectsGrid />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
