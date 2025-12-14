import Image from "next/image";

const socialLinks = [
  {
    url: "https://www.instagram.com/spacesandstories.com/",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607593e668da5c321de0b9ef_005-instagram-1.svg",
    alt: "Home Interiors in Bangalore",
  },
  {
    url: "https://www.youtube.com/channel/UC8cBXJ5RKIdJy2-naeTD9xA",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d2c24cb33ac35adc96_001-youtube-2.svg",
    alt: "Home Interiors in Bangalore",
  },
  {
    url: "https://www.facebook.com/spacesandstories.com",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d299f537dbd93e0a35_002-facebook-3.svg",
    alt: "Home Interiors in Bangalore",
  },
  {
    url: "https://www.linkedin.com/company/designbrahma/?viewAsMember=true",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/caf00174-f7c9-4423-bc94-36862665936d-aantrik-in/assets/svgs/607592d2ddd93323f0536c9e_004-linkedin-4.svg",
    alt: "home interiors in bangalore",
  },
];

export default function FooterSocial() {
  return (
    <section className="bg-background py-16 md:py-20 text-foreground">
      <div className="container mx-auto px-5 text-center md:px-10">
        <h1 className="mb-4 font-sans text-3xl font-semibold uppercase leading-[1.2] tracking-wide text-[#2B2B2B] sm:text-4xl md:text-[56px]">
          INTERIOR DESIGN STUDIO
        </h1>
        <h2 className="mb-8 font-sans text-xl font-medium leading-[1.4] text-[#2B2B2B] md:text-[28px]">
          Live By Design
        </h2>
        <div className="flex items-center justify-center gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block transition-transform duration-300 hover:scale-110 opacity-100 hover:opacity-80"
            >
              <Image
                src={link.icon}
                alt={link.alt}
                width={25}
                height={25}
                className="h-6 w-6"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}