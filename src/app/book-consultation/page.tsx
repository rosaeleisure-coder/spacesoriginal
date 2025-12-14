import Navbar from "@/components/sections/navbar";

export default function BookConsultation() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[140px] pb-20 px-5 sm:px-10 lg:px-[60px] max-w-[1400px] mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#333] mb-8">Book a Consultation</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            Schedule a consultation with our design experts.
          </p>
        </div>
      </div>
    </main>
  );
}
