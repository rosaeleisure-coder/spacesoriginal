import Navbar from "@/components/sections/navbar";
import BlogsFeatured from "@/components/sections/blogs-featured";
import BlogsList from "@/components/sections/blogs-list";
import FooterLinks from "@/components/sections/footer-links";
import FooterSocial from "@/components/sections/footer-social";

export default function AllBlogs() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <BlogsFeatured />
        <BlogsList />
        <FooterLinks />
        <FooterSocial />
      </div>
    </main>
  );
}
