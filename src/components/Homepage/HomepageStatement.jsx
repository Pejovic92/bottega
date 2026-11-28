import { useRef } from "react";
import useInView from "../../hooks/useInView";

// A small ruler, like the one on the "tt" of the logo: a base line with a tick every 8px, every
// fourth one longer.
const rulerPath = [
  "M1 14H97",
  ...Array.from({ length: 13 }, (_, i) => `M${i * 8 + 1} 14V${i % 4 === 0 ? 3 : 8}`),
].join("");

// A pause between the hero and the next section: Bottega's promise in one sentence, in big
// Fraunces, on the warmer paper tone (a shade darker than the navbar and the off-white band below,
// so the two bands stay apart). Above the sentence sits the ruler from the logo, a nod to furniture
// made to measure. (A dark band was tried and found too heavy.)
// The sentence is as big as the section headings (such as "Šta izrađujemo"), so it reads as a
// pause rather than a second hero heading; bigger sizes were tried and felt too loud.
// Phones: three lines. From tablets up: two, broken after "pravimo". "vaš." is in Fraunces italic
// (index.html loads the italic for just these letters) and the buttons' dark brown.
// Contrast on paper: the sentence 13.2:1, "vaš." 8.6:1.
// The band's content fades in and rises a little whenever it has scrolled a bit into view, and
// "vaš." follows a moment later, as the point of the sentence. Out of view it waits hidden, so it
// plays again every time the band comes back. With reduced motion it is all simply there.
const HomepageStatement = () => {
  const contentRef = useRef(null);
  const inView = useInView(contentRef, { initial: false, rootMargin: "0px 0px -15% 0px" });

  return (
    <section className="bg-paper px-6 py-12 text-[#26272E] sm:px-8 sm:py-14 lg:py-16">
      <div
        ref={contentRef}
        className={`mx-auto flex max-w-xl flex-col items-center gap-4 text-center lg:max-w-none ${inView ? "motion-safe:animate-[fade-up_1.2s_ease-out_both]" : "motion-safe:opacity-0"}`}
      >
        <svg
          aria-hidden="true"
          width="98"
          height="15"
          viewBox="0 0 98 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="text-[#5E3D25]"
        >
          <path d={rulerPath} />
        </svg>
        <p className="text-balance font-fraunces text-[26px] leading-[1.15] sm:text-[30px] lg:text-[34px] xl:text-[40px]">
          Svaki komad nameštaja pravimo <br className="max-sm:hidden" />
          za jedan prostor:{" "}
          {/* inline-block, so the rise works on a single word. Until its turn it stays hidden. */}
          <span
            className={`inline-block italic text-[#5E3D25] ${inView ? "motion-safe:animate-[fade-up_0.8s_ease-out_0.9s_both]" : ""}`}
          >
            vaš.
          </span>
        </p>
      </div>
    </section>
  );
};

export default HomepageStatement;
