import { About } from "@/components/about";
import { Brands } from "@/components/brands";
import { EducationContact } from "@/components/education-contact";
import { Footer } from "@/components/footer";
import { Goals } from "@/components/goals";
import { Hero } from "@/components/hero";
import { Learning } from "@/components/learning";
import { Life } from "@/components/life";
import { Navigation } from "@/components/navigation";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="top">
        <Hero />
        <About />
        <Brands />
        <Skills />
        <Goals />
        <Learning />
        <Life />
        <EducationContact />
      </main>
      <Footer />
    </>
  );
}
