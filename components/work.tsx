import CaseStudy from "./case-study";
import Projects from "./projects";
import SectionLabel from "./section-label";

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="mx-auto w-full max-w-[1080px] px-5 pt-10 md:px-8 md:pt-12">
        <SectionLabel id="work-title" number="02">
          Selected work
        </SectionLabel>
      </div>
      <CaseStudy />
      <div className="mx-auto w-full max-w-[1080px] px-5 md:px-8">
        <Projects />
      </div>
    </section>
  );
}
