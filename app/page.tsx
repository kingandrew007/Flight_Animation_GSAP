import FlightAnimation from "./components/FlightAnimation";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="w-full bg-black">
      {/* 1. Intro Hero Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center bg-neutral-950 z-10 relative">
        <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-6">
          THE APEX
        </h1>
        <p className="text-neutral-400 font-mono text-xs uppercase tracking-[0.3em]">
          Scroll to Take Off
        </p>
        {/* Animated Line */}
        <div className="w-[1px] h-24 bg-gradient-to-b from-blue-500 to-transparent mt-8 animate-pulse"></div>
      </section>

      {/* 2. The Flight Sequence (Pinned Scroll) */}
      <FlightAnimation />

      {/* 3. The Footer */}
      <Footer />
    </main>
  );
}