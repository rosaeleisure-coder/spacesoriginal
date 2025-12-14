import React from "react";

const column1 = [
  { name: "PURVA SKYDALE", location: "Bangalore" },
  { name: "ROHAN UPAVAN", location: "Bangalore" },
  { name: "SOBHA ROYAL PAVILION", location: "Bangalore" },
  { name: "SERENITY TOWERS", location: "Mumbai" },
  { name: "DNR CASABLANCA", location: "Bangalore" },
  { name: "INDEPENDENT HOME", location: "Richmond road BLR" },
  { name: "MY HOME BHOOJA", location: "HITEC City HYD" },
];

const column2 = [
  { name: "NAMBIAR ELLEGENZA", location: "Bangalore" },
  { name: "BREN ZAHARA", location: "Bangalore" },
  { name: "ZION HILLS", location: "Bangalore" },
  { name: "PRESTIGE SONG OF SOUTH", location: "Bangalore" },
  { name: "DNR CASABLANCA", location: "Bangalore" },
  { name: "ORTUS HOME", location: "Hebbal BLR" },
  { name: "BALASON HOUSE", location: "Shimla H.P." },
];

const column3 = [
  { name: "ASSETZ MARQ", location: "Bangalore" },
  { name: "SNN RAJ ETTERNIA", location: "Bangalore" },
  { name: "HOUSE OF HIRANANDANI", location: "Bangalore" },
  { name: "TATA AQUILA", location: "Bangalore" },
  { name: "SREE UTOPIA APARTMENTS", location: "Bangalore" },
  { name: "SNN RAJ GREENBAY", location: "Bangalore" },
  { name: "TOTAL ENVIRONMENT", location: "Bannerghatta, Bangalore" },
];

const column4 = [
  { name: "ADARSH SANCTUARY", location: "Bangalore" },
  { name: "SHAPOORJI PALLONJI PARKWEST", location: "Bangalore" },
  { name: "SJR BLUE WATERS", location: "Bangalore" },
  { name: "ELITA PROMENADE", location: "Bangalore" },
  { name: "PURVA PALM BEACH", location: "Bangalore" },
  { name: "SOBHA CLOVELLY", location: "Bangalore" },
  { name: "EMBASSY PRISTINE", location: "Bellandur BLR" },
];

const column5 = [
  { name: "SOBHA DAFFODIL", location: "Bangalore" },
  { name: "BREN ZAHARA", location: "Bangalore" },
  { name: "ARVIND OASIS", location: "Bangalore" },
  { name: "THE CENTRAL REGENCY ADDRESS MAKERS", location: "Bangalore" },
  { name: "VISTA AZALEA", location: "Bangalore" },
  { name: "PENINSULA HEIGHTS", location: "J.P. Nagar BLR" },
];

const column6 = [
  { name: "ADARSH SANCTUARY", location: "Bangalore" },
  { name: "PRESTIGE ELYSIAN", location: "Bangalore" },
  { name: "TATA AQUILA", location: "Bangalore" },
  { name: "KRK URBAN VILLE", location: "Bangalore" },
  { name: "BHUVI BY AMSHA", location: "Bangalore" },
  { name: "ONE BANGALORE WEST", location: "Rajajinagar, Bangalore" },
  { name: "SNN RAJ ETTERNIA", location: "Haralur Rd BLR" },
];

const allColumns = [column1, column2, column3, column4, column5, column6];

export default function FooterProjectsGrid() {
  return (
    <section className="bg-background py-16 border-t border-border">
      <div className="container mx-auto px-5 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-10 lg:gap-8 items-start">
          {allColumns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-6">
              {col.map((project, itemIdx) => (
                <div key={itemIdx} className="flex flex-col gap-1">
                  <h4 className="font-bold text-[11px] leading-snug tracking-[0.05em] uppercase text-foreground">
                    {project.name}
                  </h4>
                  <p className="text-[11px] leading-snug text-[#666666]">
                    {project.location}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}