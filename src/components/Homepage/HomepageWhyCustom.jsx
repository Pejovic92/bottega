import { useLayoutEffect, useRef } from "react";
import PropTypes from "prop-types";
import useInView from "../../hooks/useInView";
import wardrobePhoto from "../../assets/Fitted-Wardrobes.jpg";

// What made-to-measure furniture gives that ready-made furniture doesn't. Draft text, to be
// refined.
const reasons = [
  {
    title: "Bez izgubljenog prostora",
    text: "Nameštaj ide od poda do plafona i od zida do zida, a koristi i niše, kosine i uglove.",
  },
  {
    title: "Raspored prema vašim stvarima",
    text: "Police, fioke, šipke i pregrade raspoređujemo prema onome što ćete u nameštaju zaista držati.",
  },
  {
    title: "Izgled koji vi birate",
    text: "Dekor, frontove i ručke birate vi, tako da se nameštaj uklopi u ostatak prostora.",
  },
];

// How far apart (ms) reasons that come into view together start, as with the hero's words.
const STAGGER = 350;

// One reason, under a thin line. It slides in from the left once it has scrolled a bit into view,
// from closer than the hero's words, as it is a block of text; out of view it waits hidden, so it
// plays again every time it comes back. Reasons that come into view together follow one another,
// STAGGER apart; one that comes into view on its own starts right away. `lastStart` holds when the
// latest one started.
const Reason = ({ title, text, lastStart }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { initial: false, rootMargin: "0px 0px -15% 0px" });

  // Runs before the browser paints, so the animation starts with this delay.
  useLayoutEffect(() => {
    if (!inView) return;
    const now = performance.now();
    const start = Math.max(now, lastStart.current + STAGGER);
    lastStart.current = start;
    ref.current.style.animationDelay = `${Math.round(start - now)}ms`;
  }, [inView, lastStart]);

  return (
    <li
      ref={ref}
      className={`border-t border-[#BDC1AF] py-5 [--slide-from:-4rem] last:pb-0 ${inView ? "motion-safe:animate-[slide-in-left_1s_cubic-bezier(0.22,1,0.36,1)_both]" : "motion-safe:opacity-0"}`}
    >
      <h3 className="font-fraunces text-[20px] leading-snug xl:text-[22px]">{title}</h3>
      <p className="mt-1 text-pretty text-[15px] leading-relaxed text-[#26272E]/80 xl:text-[16px]">
        {text}
      </p>
    </li>
  );
};

Reason.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  lastStart: PropTypes.shape({ current: PropTypes.number }).isRequired,
};

// Why made-to-measure: it follows the statement band ("…za jedan prostor: vaš.") with the reasons
// behind it, before the products. A heading, one sentence on what goes wrong with ready-made
// furniture, then the reasons, each under a thin line in the hero's darker green like the values
// further down. The fitted wardrobe photo, floor to ceiling and wall to wall, shows the first one.
// Phones: the text, left-aligned so the list reads easily, then the photo in 4:3. Desktop: text on
// the left, the photo on the right, as tall as the text.
// It used to be a "Zainteresovani ste za naše proizvode?" teaser with a button down to the
// products; the hero links there now and the products follow right after this section.
// Text: #26272E, the sentence and the reasons at 80% (7.4:1 on #F9F7F2).
// The heading and the sentence fade in and rise once they have scrolled a bit into view. The three
// reasons slide in from the left one after another, like the hero's three words; each waits until
// it is itself in view, so on phones, where they come up one by one, each is seen arriving. All of
// it plays again every time it comes back into view, like the hero and the statement band; with
// reduced motion it is simply there.
const HomepageWhyCustom = () => {
  const introRef = useRef(null);
  const introInView = useInView(introRef, { initial: false, rootMargin: "0px 0px -15% 0px" });
  const lastStart = useRef(-Infinity);

  return (
    <section aria-labelledby="po-meri-naslov" className="bg-[#F9F7F2] py-16 text-[#26272E] lg:py-24">
      <div className="page-container grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col justify-center font-ledger">
          <div
            ref={introRef}
            className={introInView ? "motion-safe:animate-[fade-up_1s_ease-out_both]" : "motion-safe:opacity-0"}
          >
            <h2
              id="po-meri-naslov"
              className="font-fraunces text-[26px] leading-tight sm:text-[30px] lg:text-[34px] xl:text-[40px]"
            >
              Zašto nameštaj po meri?
            </h2>
            <p className="mt-4 max-w-[34em] text-pretty text-[16px] leading-relaxed text-[#26272E]/80 xl:text-[17px]">
              Gotov nameštaj se pravi za prosečan stan, pa retko kad legne kako treba: ostane razmak do
              zida, prazan prostor do plafona ili ugao koji ne može da se iskoristi.
            </p>
          </div>
          <ul className="mt-8">
            {reasons.map(({ title, text }) => (
              <Reason key={title} title={title} text={text} lastStart={lastStart} />
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-md lg:aspect-auto">
          <img
            src={wardrobePhoto}
            alt="Svetli ugradni ormar sa otvorenim drvenim policama u spavaćoj sobi"
            width={983}
            height={644}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-[55%_40%]"
          />
        </div>
      </div>
    </section>
  );
};

export default HomepageWhyCustom;
