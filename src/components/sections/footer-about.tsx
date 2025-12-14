import React from 'react';
import Image from 'next/image';

export default function FooterAbout() {
  return (
    <section className="w-full bg-background pt-[60px] pb-[40px] border-t border-[#eeeeee]">
      <div className="container mx-auto px-[20px] md:px-[60px] flex flex-col items-center text-center">
        {/* Logo Container */}
        <div className="mb-6 relative w-auto h-auto">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/images/659b97f734f8cfe5327fd196_aantrik_20logo_20-1.png"
            alt="Spaces and Stories Logo"
            width={200}
            height={50}
            className="object-contain mx-auto"
            priority
          />
        </div>
        
        {/* Descriptive Text & Copyright */}
        <p className="font-body text-[13px] md:text-[14px] font-normal leading-[1.6] text-[#777777] max-w-full">
          At Spaces and Stories Interiors, we try to democratize design and make it accessible for everyone. Our interior designers specialize in home interior design ideas as well as commercial interiors to make your space just the way you want. Be it a living room, kitchen, bedroom, an apartment, villa or an independent house, we are here to help you design your space according to your requirements. Our team of best interior designers in Bangalore will help you curate unique interior design experience for your dream home. Since we specialize in design, so we do not believe in outsourcing, we have our best in-house team of architects and interior designers. Get a free estimate or book a free consultation now with Spaces and Stories for your interiors. © 2018, Spaces and Stories, All rights reserved
        </p>
      </div>
    </section>
  );
}