import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import Craftsmanship from "@/components/Craftsmanship";
import Collection from "@/components/Collection";
import Atmosphere from "@/components/Atmosphere";
import Footer from "@/components/Footer";

import SmoothScrollWrapper from "@/components/SmoothScrollWrapper";

export default function Home() {
  return (
    <SmoothScrollWrapper>
      <main className="relative bg-background text-primary">
        <Navbar />
        <Hero />
        <BrandStory />
        <Craftsmanship />
        <Collection />
        <Atmosphere />
        <Footer />
      </main>
    </SmoothScrollWrapper>
  );
}
