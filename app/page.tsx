import Archive from "@/components/archive";
import CinematicScroll from "@/components/cinematic-scroll";
import Contact from "@/components/contact";
import Experience from "@/components/experience";
import Hero from "@/components/hero";
import ScrollMotion from "@/components/scroll-motion";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import Skills from "@/components/skills";
import Work from "@/components/work";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Work />
        <Archive />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
      <ScrollMotion />
      <CinematicScroll />
    </>
  );
}
