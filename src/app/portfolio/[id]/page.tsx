import { PORTFOLIO_DATA } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { MasonryGallery } from "@/components/portfolio/masonry-gallery";
import { VideoSection } from "@/components/portfolio/video-section";
import { RelatedProjects } from "@/components/portfolio/related-projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PORTFOLIO_DATA.find((p) => p.id === parseInt(id));

  if (!project) {
    notFound();
  }

  return (
    <main className="bg-white">
      {/* 1. Header Image Section: Magazine Style Vertical Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-20 px-4">
        <div className="container mx-auto max-w-4xl text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-light text-[#2C2C2C] mb-4 tracking-tight">
            {project.title}
          </h1>
          <p className="text-sm md:text-base text-gray-500 uppercase tracking-[0.2em]">
            {project.category} — {project.location} {project.year && `— ${project.year}`}
          </p>
        </div>

        {/* Featured Image - Vertical Portrait 3:4 */}
        <div className="container mx-auto max-w-2xl">
          <div className="relative aspect-[3/4] shadow-xl overflow-hidden">
            <Image
              src={project.featured_image}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Project Description Block */}
        <div className="container mx-auto max-w-3xl mt-16 md:mt-24 text-center">
          <h2 className="text-2xl font-light text-[#2C2C2C] mb-6">About the Project</h2>
          <p className="text-gray-600 leading-relaxed text-lg font-light">
            {project.details || project.description}
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-10 text-sm text-gray-500 uppercase tracking-widest border-t border-b border-gray-100 py-6">
            <div>
              <span className="block text-gray-400 text-xs mb-1">Area</span>
              {project.area || "N/A"}
            </div>
            <div>
              <span className="block text-gray-400 text-xs mb-1">Project Year</span>
              {project.year || "N/A"}
            </div>
            <div>
              <span className="block text-gray-400 text-xs mb-1">Location</span>
              {project.location}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Gallery/Collage Section */}
      <MasonryGallery images={project.images} />

      {/* 3. Video Section (if available) */}
      {project.youtubeUrl && (
        <VideoSection youtubeUrl={project.youtubeUrl} />
      )}

      {/* 4. Horizontal Bar Section (Related Projects) */}
      <RelatedProjects currentId={project.id} projects={PORTFOLIO_DATA} />

    </main>
  );
}