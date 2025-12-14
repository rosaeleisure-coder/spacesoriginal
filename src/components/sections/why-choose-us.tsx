import Image from 'next/image';

export default function WhyChooseUsSection() {
  const features = [
    {
      title: "Premium Materials",
      description: "We use carefully chosen materials for lasting quality and timeless style.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_5.png",
      alt: "Illustration of a craftsman working with premium materials"
    },
    {
      title: "5 Year Warranty",
      description: "High-quality interiors, defect-free with a 5-year warranty.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_6.png",
      alt: "Illustration of a warranty checklist"
    },
    {
      title: "Hybrid Interiors",
      description: "A perfect mix of modular convenience and custom design.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_7.png",
      alt: "Illustration of hybrid modular kitchen interior"
    },
    {
      title: "Design-First Approach",
      description: "Smart layouts and thoughtful details that start with good design.",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_8.png",
      alt: "Illustration of a designer planning layouts"
    },
  ];

  return (
    <section className="bg-background py-16 md:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10 lg:px-[60px]">
        {/* Section Header */}
        <div className="mb-16 text-center md:mb-20">
          <h2 className="mb-4 font-display text-3xl font-bold uppercase tracking-[0.05em] text-foreground md:text-4xl lg:text-[42px]">
            Why Choose Us
          </h2>
          <p className="font-body text-base font-normal tracking-wide text-text-secondary">
            Good Design For Good Moments
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              {/* Icon Container */}
              <div className="mb-6 flex h-32 w-full items-end justify-center md:mb-8">
                <div className="relative h-28 w-28 md:h-32 md:w-32">
                  <Image
                    src={feature.image}
                    alt={feature.alt}
                    fill
                    className="object-contain object-bottom"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                </div>
              </div>

              {/* Text Content */}
              <div className="max-w-[280px]">
                <h3 className="mb-3 font-body text-lg font-normal text-foreground md:text-xl">
                  {feature.title}
                </h3>
                <p className="font-body text-sm font-light leading-relaxed text-text-secondary md:text-[15px]">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}