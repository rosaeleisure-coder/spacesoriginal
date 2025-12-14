import Image from "next/image";

const IMAGES = [
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb176eec1b7c3dfe1b40_7-27.webp",
    alt: "Spaces and Stories Experience Centre - Meeting and Consulting Area",
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb205cbaa27422b0ab3b_8-28.webp",
    alt: "Modern Modular Kitchen Island Display",
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/650a6a2f4222a61c0121b95f_Untitled_20design_20_2_-29.webp",
    alt: "Cozy Bedroom Nook Seating Arrangement",
  },
  {
    src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/6405cb0134d51425b1938d18_6-30.webp",
    alt: "Living Room Storage and Decor Display",
  },
];

export default function ExperienceCentre() {
  return (
    <section className="bg-background py-[60px] md:py-[100px]">
      <div className="container mx-auto">
        {/* Section Heading */}
        <div className="mb-[40px] flex flex-col items-center text-center md:mb-[60px]">
          <h2 className="mb-3 font-display text-[28px] font-semibold leading-tight tracking-[0.02em] text-foreground md:text-[36px]">
            Our Experience Centre
          </h2>
          <p className="font-body text-[16px] leading-relaxed text-muted-foreground md:text-[16px]">
            Visit Us To Get A Feel Of What We Do
          </p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {IMAGES.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square w-full overflow-hidden bg-secondary"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}