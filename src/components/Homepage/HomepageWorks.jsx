import { useRef } from "react";
import { Link } from "react-router";
import useInView from "../../hooks/useInView";
import Icon from "../Icon/Icon";
import ProjectCard from "../Gallery/ProjectCard";
import { featuredProjects } from "../../data/projects";

// "Naši radovi" on the home page: after the process (how a piece is made), a few finished ones,
// before the call for a quote. The heading and a sentence, four projects of four different kinds
// (the gallery's cards, `featured` in src/data/projects.js; each opens its photos) and a button to
// the whole gallery (/radovi), outlined in brown so it doesn't compete with the quote band's
// filled one right below.
// Phones: the cards two by two, the button centred under them. Desktop: the four in a row, and the
// heading and the button on one line above them, the button on the right.
// On the off-white band (#F9F7F2), between the process's paper and the quote band's green. Text
// #26272E, the sentence at 80% (7.4:1); the button's brown 9.3:1.
// Once the section has scrolled a bit into view, the heading fades in and rises; then the cards
// come in from the left, from close by (36px), one after another from left to right (row by row
// on phones), and the sliding door over each photo opens to the right (ProjectCard's `door`), as
// if the pieces were being put in place and shown. Each card takes about 1.4s, all four about
// 2s, slowly enough to follow the door. It plays again each time the section comes back into view (once it has left the screen
// completely, so nothing vanishes while still in sight); with reduced motion it is all simply
// there.
const HomepageWorks = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { initial: false, replay: true, rootMargin: "0px 0px -10% 0px" });
  const appear = inView ? "motion-safe:animate-[fade-up_0.8s_ease-out_both]" : "motion-safe:opacity-0";

  const allWorks = (
    <Link
      to="/radovi"
      className="inline-flex h-[52px] shrink-0 items-center gap-2 rounded-full border border-[#5E3D25] px-7 font-ledger text-[15px] font-bold text-[#5E3D25] transition-colors hover:bg-[#5E3D25] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
    >
      Pogledajte sve radove
      <Icon name="arrowRight" className="h-[18px] w-[18px]" />
    </Link>
  );

  return (
    <section id="radovi" aria-labelledby="radovi-naslov" className="bg-[#F9F7F2] py-16 text-[#26272E] lg:py-24">
      <div ref={ref} className="page-container">
        <div className={`flex items-end justify-between gap-8 ${appear}`}>
          <div>
            <h2
              id="radovi-naslov"
              className="font-fraunces text-[26px] leading-tight sm:text-[30px] lg:text-[34px] xl:text-[40px]"
            >
              Naši radovi
            </h2>
            <p className="mt-4 max-w-[34em] text-pretty font-ledger text-[16px] leading-relaxed text-[#26272E]/80 xl:text-[17px]">
              Nekoliko komada koje smo izradili po meri i ugradili. Otvorite ih da vidite više fotografija.
            </p>
          </div>
          <div className="hidden lg:block">{allWorks}</div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-12 lg:grid-cols-4 lg:gap-x-8">
          {featuredProjects.map((project, index) => {
            const delay = 150 + index * 150;
            return (
              <li
                key={project.slug}
                style={{ animationDelay: `${delay}ms` }}
                className={`[--slide-from:-2.25rem] ${inView ? "motion-safe:animate-[slide-in-left_0.9s_cubic-bezier(0.22,1,0.36,1)_both]" : "motion-safe:opacity-0"}`}
              >
                <ProjectCard
                  project={project}
                  sizes="(min-width: 1440px) 320px, (min-width: 1024px) 22vw, 50vw"
                  door={inView}
                  doorDelay={delay + 200}
                />
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex justify-center lg:hidden">{allWorks}</div>
      </div>
    </section>
  );
};

export default HomepageWorks;
