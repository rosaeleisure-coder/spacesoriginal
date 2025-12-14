export default function FeaturedInMedia() {
  return (
    <section className="bg-white pb-20 pt-10">
      {/* Top Carousel of 5 Interior Design Project Images */}
      {/* 
        Design Instruction: "top carousel of 5 interior design project images" 
        We use the square assets provided (images_15 to images_19) to replicate the Instagram-like feed strip.
      */}
      <div className="mb-16 w-full overflow-hidden">
        <div className="flex w-full items-center justify-center gap-1 overflow-x-auto px-4 pb-4 md:gap-0 md:px-0 md:pb-0">
          {[
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_15.png",
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_16.png",
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_17.png",
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_18.png",
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/images_19.png",
          ].map((src, index) => (
            <div
              key={index}
              className="relative aspect-square h-40 flex-shrink-0 md:h-48 lg:h-64 lg:w-[20%]"
            >
              <img
                src={src}
                alt={`Interior design project ${index + 1}`}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              {/* Optional: Hover overlay to mimic Instagram feed interaction */}
              <div className="absolute inset-0 bg-black/0 transition-colors duration-300 hover:bg-black/10" />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <p className="text-[15px] font-normal tracking-[0.05em] text-[#999999] md:text-base">
            From Our Studio To The Spotlight!
          </p>
        </div>

        {/* Featured Media Articles */}
        <div className="relative">
          {/* Mobile/Tablet Navigation Arrows (Visual Only as per instructions for layout) */}
          <div className="absolute left-0 top-1/2 z-10 hidden -translate-x-12 -translate-y-1/2 lg:block">
            <button
              className="group flex h-10 w-10 items-center justify-center rounded-full text-[#1a1a1a] transition-colors hover:bg-gray-100"
              aria-label="Previous slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
          </div>
          <div className="absolute right-0 top-1/2 z-10 hidden translate-x-12 -translate-y-1/2 lg:block">
            <button
              className="group flex h-10 w-10 items-center justify-center rounded-full text-[#1a1a1a] transition-colors hover:bg-gray-100"
              aria-label="Next slide"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-16">
            {/* Left Article: Livingetc */}
            <article className="flex flex-col items-center text-center">
              {/* Logo Replica */}
              <div className="mb-8 h-8">
                <div className="flex h-full items-end">
                  <span className="font-sans text-3xl font-bold tracking-tight text-black">
                    Livingetc
                  </span>
                  <span className="ml-1 mb-[2px] text-[10px] font-bold uppercase tracking-widest text-black">
                    India
                  </span>
                </div>
              </div>

              {/* Verified Asset 1: Livingetc Article Image */}
              <div className="mb-6 w-full overflow-hidden rounded-lg">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620c5879dd8913d44713f_Fearured_20carousel_01-21.webp"
                  alt="Modern minimalist living space in Bengaluru"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="space-y-3 px-2">
                <h3 className="font-serif text-[18px] font-semibold leading-tight text-[#1a1a1a] lg:text-[20px]">
                  A Warm and Stylish Family Home in Bengaluru with a Modern
                  Minimalist Touch | Spaces and Stories Interiors
                </h3>
                <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#666666]">
                  <time dateTime="2025-03-05">March 05, 2025</time>
                  <span>•</span>
                  <span>spacesandstories.com</span>
                </div>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#666666]">
                  This space beautifully demonstrates how understated luxury can
                  be both visually striking and yet have a comforting vibe.
                </p>
              </div>
            </article>

            {/* Right Article: Elle Decor */}
            <article className="flex flex-col items-center text-center">
              {/* Logo Replica */}
              <div className="mb-8 h-8">
                <div className="flex flex-col items-center justify-center leading-none">
                  <span className="font-serif text-2xl font-bold tracking-widest text-black">
                    ELLE
                  </span>
                  <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-black">
                    DECOR
                  </span>
                </div>
              </div>

              {/* Verified Asset 2: Elle Decor Article Image */}
              <div className="mb-6 w-full overflow-hidden rounded-lg">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/67f620e249540c7e51cfb0ba_Fearured_20carousel_02-22.webp"
                  alt="Dining room with teal cabinet and wooden table"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="space-y-3 px-2">
                <h3 className="font-serif text-[18px] font-semibold leading-tight text-[#1a1a1a] lg:text-[20px]">
                  10 dining room ideas for your next plate to palette
                  transformation | Spaces and Stories Interiors
                </h3>
                <div className="flex items-center justify-center gap-2 text-xs font-medium text-[#666666]">
                  <time dateTime="2024-08-12">August 12, 2024</time>
                  <span>•</span>
                  <span>spacesandstories.com</span>
                </div>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#666666]">
                  One of the contenders of astutely minimal dining room ideas
                  and designed by Vedika Modi and Aman Thakur of Spaces and Stories
                  Interiors and Architecture is all about striking a balance
                  between cozy and contemporary, modern yet organic.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-16 flex flex-col items-center">
          <button className="mb-6 rounded-full bg-[#A0957F] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-all hover:bg-[#8e8470] hover:shadow-lg focus:ring-2 focus:ring-[#A0957F] focus:ring-offset-2">
            Work Portfolio
          </button>
          <h2 className="font-sans text-2xl font-normal text-[#1a1a1a] lg:text-3xl">
            Our Featured Works
          </h2>
        </div>
      </div>
    </section>
  );
}