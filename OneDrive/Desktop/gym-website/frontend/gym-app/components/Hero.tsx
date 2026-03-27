"use client";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-12 text-white md:px-6 md:pt-28">
       {/* Video Hintergrund */}
      <video
        autoPlay
        muted
        loop
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/gym.mp4" type="video/mp4" />
      </video>

      {/* Overlay (dunkel) */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Inhalt über Video */}
      <div className="relative z-10 text-center">
        <h1 className="mb-5 text-3xl font-bold leading-tight sm:text-4xl md:mb-6 md:text-7xl">Transform Your Body</h1>

        <p className="mb-8 max-w-2xl text-base text-gray-300 sm:text-lg md:text-xl">
          Build strength, improve endurance, and reach your fitness goals with
          expert trainers and modern equipment.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-x-4">
          <button
           onClick={() => document.getElementById("membership")
            ?.scrollIntoView({ behavior: "smooth" })}
          className="w-full rounded-lg bg-red-600 px-6 py-3 font-semibold hover:bg-red-700 sm:w-auto">
            Zum Angebot
        
          </button>
          <Link href="/trial" className="w-full rounded-lg border border-white px-6 py-3 font-semibold hover:bg-white hover:text-black sm:w-auto">
            Probe Training
          </Link>
        </div>
      </div>
    
    </section>
  );
}
