export default function BlogsFeatured() {
  return (
    <section className="w-full bg-white py-20 text-[#2B2B2B]">
      <div className="container mx-auto px-4 md:px-10 lg:px-[40px] max-w-[1200px]">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-[13px] md:text-sm font-normal tracking-wide text-[#888888] uppercase opacity-80">
            From Our Studio To The Spotlight!
          </p>
        </div>

        {/* Carousel / Grid Area */}
        <div className="relative">
          {/* Navigation Arrows (Visual Only for clone) */}
          <button 
            className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 p-2 text-[#888888] hover:text-[#2B2B2B] transition-colors hidden md:block"
            aria-label="Previous slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          
          <button 
            className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 p-2 text-[#888888] hover:text-[#2B2B2B] transition-colors hidden md:block"
            aria-label="Next slide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            {/* Card 1: Livingetc */}
            <article className="flex flex-col group cursor-pointer">
              {/* Publisher Logo Area */}
              <div className="h-16 flex items-center justify-center mb-6">
                 {/* Recreating Livingetc Logo style text since asset is missing - bold condensed sans */}
                 <div className="text-3xl font-sans tracking-tight">
                    <span className="font-bold text-black" style={{ letterSpacing: '-0.02em' }}>Living</span>
                    <span className="font-normal text-black" style={{ letterSpacing: '-0.02em' }}>etc</span>
                    <span className="block text-[10px] font-bold tracking-widest text-center mt-[-4px] ml-[2px]">INDIA</span>
                 </div>
              </div>

              <div className="overflow-hidden rounded-lg mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000" 
                  alt="A Warm and Stylish Family Home in Bengaluru" 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col space-y-3">
                <h3 className="font-serif text-[22px] md:text-[24px] leading-[1.3] text-[#2B2B2B] font-medium">
                  A Warm and Stylish Family Home in Bengaluru with a Modern Minimalist Touch | Spaces and Stories Interiors
                </h3>
                
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#888888]">
                  <time dateTime="2024-03-08">March 08, 2024</time>
                  <span>spacesandstories.com</span>
                </div>

                <p className="font-sans text-[15px] leading-[1.7] text-[#555555] line-clamp-3 md:line-clamp-none">
                  This space beautifully demonstrates how understated luxury can be both visually striking and yet have a comforting vibe.
                </p>
              </div>
            </article>

            {/* Card 2: ELLE DECOR */}
            <article className="flex flex-col group cursor-pointer">
              {/* Publisher Logo Area */}
              <div className="h-16 flex items-center justify-center mb-6">
                 {/* Recreating ELLE DECOR Logo style - Serif elegant */}
                 <div className="text-center">
                    <div className="font-serif text-3xl tracking-[0.2em] font-normal text-black ml-2">ELLE</div>
                    <div className="font-sans text-[10px] tracking-[0.4em] font-light text-black mt-1 ml-1">DECOR</div>
                 </div>
              </div>

              <div className="overflow-hidden rounded-lg mb-6">
                <img 
                  src="https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1000" 
                  alt="Dining room with green cabinet" 
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-in-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col space-y-3">
                <h3 className="font-serif text-[22px] md:text-[24px] leading-[1.3] text-[#2B2B2B] font-medium">
                  10 dining room ideas for your next plate to palette transformation | Spaces and Stories Interiors
                </h3>
                
                <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#888888]">
                  <time dateTime="2024-08-13">August 13, 2024</time>
                  <span>spacesandstories.com</span>
                </div>

                <p className="font-sans text-[15px] leading-[1.7] text-[#555555] line-clamp-3 md:line-clamp-none">
                  One of the contenders of astutely minimal dining room ideas and designed by Vedika Modi and Aman Thakur of Spaces and Stories Interiors and Architecture is all about striking a balance between cozy and contemporary, modern yet organic.
                </p>
              </div>
            </article>
            
          </div>
        </div>
      </div>
    </section>
  );
}