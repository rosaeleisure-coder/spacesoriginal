import Image from "next/image";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/spacesandstories.com/",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607593e668da5c321de0b9ef_005-instagram-1.svg",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UC8cBXJ5RKIdJy2-naeTD9xA",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d2c24cb33ac35adc96_001-youtube-2.svg",
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/spacesandstories.com",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d299f537dbd93e0a35_002-facebook-3.svg",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/designbrahma/?viewAsMember=true",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d2ddd93323f0536c9e_004-linkedin-4.svg",
  },
];

export default function StudioIntro() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="container mx-auto px-5 lg:px-[60px] max-w-[1400px] flex flex-col items-center text-center">
        <h1 className="font-display text-[32px] md:text-[48px] font-bold leading-tight tracking-[0.05em] uppercase text-foreground mb-4">
          Interior Design Studio
        </h1>
        <h2 className="font-body text-[16px] md:text-[18px] text-[#777777] mb-8 lg:mb-10 font-normal tracking-wide">
          Live By Design
        </h2>
        
        <div className="flex items-center justify-center gap-6 md:gap-8">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-[25px] h-[25px] hover:opacity-75 transition-opacity duration-200 block"
              aria-label={`Follow us on ${social.name}`}
            >
              <Image
                src={social.icon}
                alt={`${social.name} icon`}
                width={25}
                height={25}
                className="w-full h-full object-contain"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
