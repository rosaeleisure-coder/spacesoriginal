export default function PortfolioHero() {
  return (
    <section className="bg-background py-16 lg:py-24 border-b border-border">
      <div className="container mx-auto px-5 lg:px-[60px] max-w-[1400px] flex flex-col items-center text-center">
        <h1 className="font-display text-[40px] md:text-[56px] lg:text-[64px] font-bold leading-tight tracking-[0.05em] uppercase text-foreground mb-6">
          Our Portfolio
        </h1>
        <p className="font-body text-[16px] md:text-[18px] text-muted-foreground max-w-[800px] leading-relaxed">
          Explore our collection of thoughtfully designed spaces that blend functionality with aesthetic excellence. 
          Each project tells a unique story of craftsmanship and attention to detail.
        </p>
      </div>
    </section>
  );
}
