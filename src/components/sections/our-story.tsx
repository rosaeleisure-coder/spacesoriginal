import React from 'react';
import Image from 'next/image';

const OurStorySection = () => {
  return (
    <section className="w-full bg-background py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-5 md:px-10 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column - Image */}
          <div className="relative w-full aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4] bg-[#f5f5f5] rounded-sm overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1632&ixlib=rb-4.0.3" 
              alt="Spaces and Stories Founders Vedika and Aman"
              fill
              className="object-cover object-center"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Right Column - Text Content */}
          <div className="flex flex-col space-y-6 lg:space-y-8 text-foreground">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-wider text-center lg:text-left font-display">
              Our Story
            </h2>
            
            <div className="space-y-6 text-base md:text-[16px] leading-relaxed md:leading-[1.8] font-body text-foreground/90">
              <p>
                The story of Spaces and Stories began in 2016 with a simple idea: every home should be thoughtfully crafted with intention and care. Architect Vedika and Aman connected through their shared passion for design and craftsmanship, and together they founded Spaces and Stories to create bespoke homes.
              </p>
              
              <p>
                What started as a shared vision has grown into a practice dedicated to bringing this belief to life in every space we touch.
              </p>
              
              <p>
                People with similar ideas found their way to us—designers, craftspeople, and thinkers who believed that every home deserves individual attention and care.
              </p>
              
              <p>
                From the beginning, we knew that creating bespoke homes meant being involved in every step of the process. Design is only as good as its execution, so we built our practice around both—carefully considering each detail during the design phase and following through with meticulous craftsmanship during implementation.
              </p>
              
              <p>
                Over the years, our team has grown organically, bringing together diverse perspectives and skills that reflect the vibrant community we serve in Bangalore. Each project teaches us something new, and each family brings their own story that shapes how we approach their home.
              </p>
              
              <p>
                Today, we work with people who understand that their home should be as unique as they are. Whether it&apos;s a quiet reading corner that feels just right or a kitchen designed around how you actually cook and live, we believe in creating homes that feel authentically yours.
              </p>

              <p className="font-bold text-foreground pt-2">
                At Spaces and Stories, we&apos;re crafting bespoke homes &apos;one home at a time.&apos;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStorySection;