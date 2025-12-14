import Navbar from "@/components/sections/navbar";
import PortfolioHero from "@/components/sections/portfolio-hero";
import PortfolioGrid from "@/components/sections/portfolio-grid";
import FooterProjects from "@/components/sections/footer-projects";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <PortfolioHero />
        <PortfolioGrid />
        <FooterProjects />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
