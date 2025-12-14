import Navbar from "@/components/sections/navbar";

export default function JoinOurTeam() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[140px] pb-20 px-5 sm:px-10 lg:px-[60px] max-w-[1400px] mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-[#333] mb-8">We Are Hiring!</h1>
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 leading-relaxed mb-6">
            Join our talented team and help us create extraordinary spaces.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We're always looking for passionate designers and architects to join our team.
          </p>
        </div>
      </div>
    </main>
  );
}
