

import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import {Studio} from "@/components/Studio";
import { Wellness } from "@/components/Wellness";
import { Membership } from "@/components/Membership";
import { Footer2 } from "@/components/Footer2";
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col">
      <Hero />
      <Footer />
      <Studio />
      <Wellness />
      <Membership />
      <Footer2 />

    </main>
  );
}