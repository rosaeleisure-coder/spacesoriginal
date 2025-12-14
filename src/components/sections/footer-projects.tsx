import React from "react";
import Image from "next/image";

const projects = [
  { name: "PURVA SKYDALE", location: "Bangalore" },
  { name: "NAMBIAR ELLEGNEZA", location: "Bangalore" },
  { name: "ASSETZ MARQ", location: "Bangalore" },
  { name: "ADARSH SANCTUARY", location: "Bangalore" },
  { name: "SOBHA DAFFODIL", location: "Bangalore" },
  { name: "ADARSH SANCTUARY", location: "Bangalore" },
  { name: "ROHAN UPAWAN", location: "Bangalore" },
  { name: "BREN ZAHARA", location: "Bangalore" },
  { name: "SNN RAJ ETTERNIA", location: "Bangalore" },
  { name: "SHAPOORJI PALLONJI PARKWEST", location: "Bangalore" },
  { name: "BREN ZAHARA", location: "Bangalore" },
  { name: "PRESTIGE ELYSIAN", location: "Bangalore" },
  { name: "PURVA PROMENADE", location: "Bangalore" },
  { name: "SNN RAJ ETTERNIA", location: "Bangalore" },
  { name: "HOUSE OF HIRANANDANI", location: "Bangalore" },
  { name: "SJR BLUE WATERS", location: "Bangalore" },
  { name: "PRESTIGE ELYSIAN", location: "Bangalore" },
  { name: "TATA AQUILA", location: "Bangalore" },
  { name: "SOBHA ROYAL PAVILION", location: "Bangalore" },
  { name: "ZION HILLS", location: "Bangalore" },
  { name: "TATA AQUILA", location: "Bangalore" },
  { name: "ELITA PROMENADE", location: "Bangalore" },
  { name: "ARVIND OASIS", location: "Bangalore" },
  { name: "KRK URBAN VILLE", location: "Bangalore" },
  { name: "SERENITY TOWERS, MUMBAI", location: "Mumbai" },
  { name: "PRESTIGE SONG OF SOUTH", location: "Bangalore" },
  { name: "SREE UTOPIA APARTMENTS", location: "Bangalore" },
  { name: "PURVA PALM BEACH", location: "Bangalore" },
  { name: "THE CENTRAL REGENCY ADDRESS MAKERS", location: "Bangalore" },
  { name: "BHUVI BY AMSHA", location: "Bangalore" },
  { name: "DNR CASABLANCA", location: "Bangalore" },
  { name: "DNR CASABLANCA", location: "Bangalore" },
  { name: "SNN RAJ GREENBAY", location: "Bangalore" },
  { name: "SOBHA CLOVELLY", location: "Bangalore" },
  { name: "VISTA AZALEA", location: "Bangalore" },
  { name: "ONE BANGALORE WEST", location: "Rajajinagar, Bangalore" },
  { name: "INDEPENDENT HOME", location: "Richmond road BLR" },
  { name: "ORTUS HOME", location: "Hebbal BLR" },
  { name: "TOTAL ENVIRONMENT", location: "Bannerghatta, Bangalore" },
  { name: "EMBASSY PRISTINE", location: "Bellandur BLR" },
  { name: "PENINSULA HEIGHTS", location: "J.P. Nagar BLR" },
  { name: "SNN RAJ ETTERNIA", location: "Haralur Rd BLR" },
  { name: "MY HOME BHOOJA", location: "HITEC City HYD" },
  { name: "BALASON HOUSE", location: "Shimla H.P." },
];

export default function FooterProjects() {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-5 md:px-10 lg:px-16 w-full max-w-[1400px]">
        {/* Header Section */}
        <div className="flex flex-col items-center justify-center mb-16 md:mb-20">
          <div className="mb-8 w-40 md:w-[175px]">
            <Image
              src="https://cdn.prod.website-files.com/604de6c4f1ea30892f100cb1/659b97f734f8cfe5327fd196_aantrik%20logo%20.png"
              alt="Spaces and Stories Logo"
              width={175}
              height={40}
              className="w-full h-auto object-contain"
            />
          </div>
          <p className="text-center text-[#777777] text-xs leading-relaxed max-w-[900px] font-normal font-body">
            At Spaces and Stories Interiors, we try to democratize design and make it
            accessible for everyone. Our interior designers specialize in home
            interior design ideas as well as commercial interiors to make your
            space just the way you want. Be it a living room, kitchen, bedroom,
            an apartment, villa or an independent house, we are here to help you
            design your space according to your requirements. Our team of best
            interior designers in Bangalore will help you curate unique interior
            design experience for your dream home. Since we specialize in
            design, so we do not believe in outsourcing, we have our best
            in-house team of architects and interior designers. Get a free
            estimate or book a free consultation now with Spaces and Stories for your
            interiors. © 2018, Spaces and Stories, All rights reserved
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-6 md:gap-y-10">
          {projects.map((project, index) => (
            <div key={`${project.name}-${index}`} className="flex flex-col">
              <h4 className="text-[10px] md:text-[11px] font-semibold text-[#333333] uppercase tracking-wider mb-1 font-body">
                {project.name}
              </h4>
              <p className="text-[10px] md:text-[11px] text-[#777777] font-normal leading-tight font-body">
                {project.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}