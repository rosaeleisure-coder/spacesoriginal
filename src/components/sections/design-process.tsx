import React from 'react';

const DesignProcessSection = () => {
  const steps = [
    {
      title: "1. Meet Designer And Ideate",
      description: "We start by understanding your needs and checking out the space. Then, we work on layouts, mood boards, and designs to create solutions that fit the space and feel just right."
    },
    {
      title: "2. Crafting The Vision",
      description: "We develop detailed 3D designs, technical drawings, and meticulously curate materials for the project. Every aspect of the interiors is thoughtfully designed, with attention to every inch of detail."
    },
    {
      title: "3. Production And Delivery",
      description: "Once BOQ is approved by the client, we translate approved designs into production and ensure timely delivery of materials to your site, keeping you updated throughout the process."
    },
    {
      title: "4. Installation And Styling",
      description: "We take care of installing the interiors and adding those final touches with styling to make the space look complete and feel like home."
    }
  ];

  return (
    <section className="w-full py-16 md:py-24 bg-background">
      <div className="container mx-auto px-5 md:px-10 lg:px-[60px] max-w-[1400px]">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-16 lg:mb-20">
          <h2 className="text-[32px] md:text-4xl lg:text-[36px] font-display font-semibold text-foreground tracking-[0.02em] mb-3 md:mb-4">
            Interior Design Process
          </h2>
          <p className="text-[#777777] font-body text-sm md:text-base lg:text-[16px] font-light tracking-wide">
            Personalized Home Interiors In Few Easy Steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 lg:gap-x-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col space-y-3 md:space-y-4 text-left group">
              <h3 className="text-lg md:text-[20px] font-body font-normal text-foreground leading-[1.4]">
                {step.title}
              </h3>
              <p className="font-body text-[14px] md:text-[15px] leading-[1.6] md:leading-[1.7] text-[#777777] font-light">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default DesignProcessSection;