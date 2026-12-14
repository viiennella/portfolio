import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ContactTeaser } from "@/components/sections/ContactTeaser";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TestimonialsAchievements } from "@/components/sections/TestimonialsAchievements";
import { TopBar } from "@/components/sections/TopBar";


export default function Home() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <Marquee />
        <SelectedWork />
        <AboutTeaser />
        <TestimonialsAchievements />
        <ContactTeaser />
      </main>
      <Footer />

    </>
  );
}
