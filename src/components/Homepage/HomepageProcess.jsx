import { useEffect, useRef, useState } from "react";
import Icon from "../Icon/Icon";
import { Ruler } from "./ProductCardFront";
import apartment800 from "../../assets/process/step1-apartment-800.jpg";
import apartment1400 from "../../assets/process/step1-apartment-1400.jpg";
import sketch from "../../assets/sketch.jpeg";
import decors800 from "../../assets/process/chipboard_options2-800.jpg";
import decors1215 from "../../assets/process/chipboard_options2.jpg";
import boards800 from "../../assets/process/step4-boards-800.jpg";
import boards1400 from "../../assets/process/step4-boards-1400.jpg";
import kitchen800 from "../../assets/process/step5-kitchen-800.jpg";
import kitchen1400 from "../../assets/process/step5-kitchen-1400.jpg";
import finished800 from "../../assets/process/step6-finished-800.jpg";
import finished1400 from "../../assets/process/step6-finished-1400.jpg";

// The road from the first visit to the finished piece. Draft text, to be refined.
// Step 2 shows a SketchUp design (sketch.jpeg) and step 3 a fan of board decors
// (chipboard_options2.jpg). Steps 1, 4 and 5 are photos of a real job, added in place of stock
// images: an empty kitchen before measuring (appartment.jpeg, full frame, retouched so only the
// walls show: a cabinet carcass, a loose board and a cable in the bottom-right corner were painted
// out; the result is appartment-retouched.jpeg), edge-banded oak-decor strips on the bench
// (workshop_assembling.jpeg, cut high enough to keep the drill battery and tools in view) and the
// kitchen being fitted (kitchen_montage2.jpeg). The last two are portrait shots, cut to 4:3 to fit
// the frame. All three are resized to 800 and 1400 px. Step 6 is
// still a free Pexels stand-in (pexels.com/license: commercial use, no credit required):
// pexels.com/photo/6782465.
const steps = [
  {
    title: "Izlazak na teren",
    lead: "Sve počinje razgovorom.",
    text: "Dolazimo kod vas, upoznajemo prostor i precizno ga merimo. Razgovaramo o vašim željama, navikama i budžetu, jer od toga zavisi svaki sledeći korak.",
    image: { src: apartment1400, srcSet: `${apartment800} 800w, ${apartment1400} 1400w` },
    alt: "Prazna kuhinja pre izrade: zidovi sa pločicama, utičnicama i priključcima za vodu",
  },
  {
    title: "Idejno rešenje i 3D prikaz",
    lead: "Vidite nameštaj pre nego što nastane.",
    text: "Na osnovu mera i razgovora pravimo predlog rešenja i 3D prikaz: raspored, unutrašnju organizaciju, boje i materijale. Tačno znate kako će izgledati u vašem prostoru.",
    image: { src: sketch },
    alt: "3D model ugaonog garderobera sa merama, napravljen u SketchUp-u",
  },
  {
    title: "Usaglašavanje i ponuda",
    lead: "Svaki detalj po vašoj meri.",
    text: "Zajedno doterujemo rešenje: dekore, ručke, okove, police i fioke. Kad je sve dogovoreno, dobijate konačnu ponudu i rok izrade.",
    image: { src: decors1215, srcSet: `${decors800} 800w, ${decors1215} 1215w` },
    alt: "Lepeza uzoraka pločastih materijala u različitim tonovima drveta",
  },
  {
    title: "Izrada u radionici",
    lead: "Preciznost u svakom delu.",
    text: "Kada je sve dogovoreno, u radionici izrađujemo i sklapamo vaš nameštaj i pripremamo ga za isporuku.",
    image: { src: boards1400, srcSet: `${boards800} 800w, ${boards1400} 1400w` },
    alt: "Isečene letvice od iverice u dekoru hrasta, sa nalepljenom kant trakom, na radnom stolu okružene alatom",
  },
  {
    title: "Isporuka i montaža",
    lead: "Spremno za upotrebu.",
    text: "Dovozimo i montiramo nameštaj, podešavamo vrata i fioke i ostavljamo prostor uredan.",
    image: { src: kitchen1400, srcSet: `${kitchen800} 800w, ${kitchen1400} 1400w` },
    alt: "Kuhinja u montaži: visoki regal sa policama u dekoru hrasta, pored korpusa donjih i gornjih elemenata",
  },
  {
    title: "Uživajte u novom prostoru",
    lead: "Nameštaj koji traje.",
    text: "Vaš novi nameštaj je spreman za svakodnevni život. Ako i kasnije nešto zatreba, tu smo da pomognemo.",
    image: { src: finished1400, srcSet: `${finished800} 800w, ${finished1400} 1400w`, position: "50% 55%" },
    alt: "Gotov garderober sa policama, fiokama i osvetljenjem",
  },
];

// A swipe this much wider than tall, and at least this long (px), changes the step on phones.
const SWIPE_MIN = 40;

// The six steps as numbered tabs, every step's name always in view, and under them the chosen
// step: a large number, its name, a sentence in brown and the text, round previous and next buttons
// with the next step's name beside them, and its photo.
// The numbers sit on a ruler, like the one on the product cards and under the "Zašto Bottega?"
// photos: faint ahead, drawn in brown, its base line twice as thick, up to the chosen step, so it
// shows how far along the road you are; the steps already passed get a brown ring, and the chosen
// one's filled circle is nearly a third larger (scaled, so the names under the numbers don't move;
// the tabs leave it room above and below).
// Phones: the row of tabs scrolls sideways (each tab as wide, so the ruler can run under them) and
// keeps the chosen one in the middle; the photo comes first, and a swipe across it goes to the next
// or previous step. Desktop: the text on the left, its top and its buttons lined up with the photo's
// top and bottom, and the photo, a little wider, on the right.
// All six steps' texts and photos are on the page, stacked in one place, and fade into each other;
// the stack is as tall as the longest text, so the section doesn't change height from step to step.
// The ones not shown are hidden from screen readers too. With reduced motion they simply swap.
// The tabs follow the usual tab pattern for keyboards and screen readers: arrow keys, Home and End
// move between steps.
// Text: #26272E; the tabs not chosen and the "Sledeće:" line at 70% (5.3:1 on paper, #F5F1EA), the
// sentence in #5E3D25. The large numbers are decoration (#BDC1AF), hidden from screen readers,
// which hear "Korak 1 od 6" in the heading instead.
const HomepageProcess = () => {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const listRef = useRef(null);
  const touch = useRef(null);
  const last = steps.length - 1;

  const go = (index) => setActive(Math.min(Math.max(index, 0), last));

  const select = (index) => {
    go(index);
    tabRefs.current[index]?.focus({ preventScroll: true });
  };

  const onKeyDown = (event) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(Math.min(Math.max(next, 0), last));
  };

  // On phones, bring the chosen tab to the middle of the row, scrolling only the row (never the
  // page, which scrollIntoView could do when the row is off screen).
  useEffect(() => {
    const list = listRef.current;
    const tab = tabRefs.current[active];
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reduced ? "auto" : "smooth",
    });
  }, [active]);

  const onTouchStart = (event) => {
    const { clientX, clientY } = event.touches[0];
    touch.current = { x: clientX, y: clientY };
  };

  const onTouchEnd = (event) => {
    if (!touch.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touch.current.x;
    const dy = clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy) * 1.5) go(active + (dx < 0 ? 1 : -1));
  };

  const fade = (shown) =>
    `motion-safe:transition-[opacity,visibility] motion-safe:duration-500 ${shown ? "visible opacity-100" : "invisible opacity-0"}`;

  return (
    <section id="kako-radimo" aria-labelledby="kako-radimo-naslov" className="bg-paper py-16 text-[#26272E] lg:py-24">
      <div className="page-container">
        <div className="text-center">
          <h2 id="kako-radimo-naslov" className="font-fraunces text-[26px] leading-tight sm:text-[30px] lg:text-[34px] xl:text-[40px]">
            Put do vašeg nameštaja
          </h2>
          <p className="mt-3 font-ledger text-[15px] text-[#26272E]/75 xl:text-base">
            Od prvog merenja do gotovog prostora, u šest koraka.
          </p>
        </div>

        <div className="-mx-4 mt-10 sm:-mx-8 lg:mx-0 lg:mt-14">
          <div
            ref={listRef}
            role="tablist"
            aria-label="Koraci od merenja do montaže"
            onKeyDown={onKeyDown}
            className="relative flex snap-x gap-2 overflow-x-auto px-4 pb-2 pt-1 [scrollbar-width:none] sm:px-8 lg:grid lg:grid-cols-6 lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {/* The ruler, from the first number's centre to the last one's: 136px tabs 8px apart on
                phones (16 or 32px of padding before the first), a sixth of the row each on desktop. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[84px] top-7 w-[720px] sm:left-[100px] lg:left-[8.333%] lg:right-[8.333%] lg:w-auto"
            >
              <Ruler className="opacity-25" />
              <span
                style={{ clipPath: `inset(0 ${100 - (active / last) * 100}% 0 0)` }}
                className="absolute inset-x-0 top-0 block motion-safe:transition-[clip-path] motion-safe:duration-700 motion-safe:ease-out"
              >
                <Ruler thick className="" />
              </span>
            </span>

            {steps.map(({ title }, index) => {
              const selected = index === active;
              const passed = index < active;
              return (
                <button
                  key={title}
                  ref={(el) => (tabRefs.current[index] = el)}
                  role="tab"
                  id={`process-tab-${index}`}
                  aria-selected={selected}
                  aria-controls="process-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => go(index)}
                  className={`group relative flex w-[136px] shrink-0 snap-center flex-col items-center gap-3 rounded-md px-1 py-1 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5E3D25]/50 lg:w-auto ${selected ? "text-[#26272E]" : "text-[#26272E]/70 hover:text-[#26272E]"}`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full border font-fraunces text-[16px] transition-colors motion-safe:transition-[color,background-color,border-color,transform] motion-safe:duration-300 ${
                      selected
                        ? "scale-[1.3] border-[#5E3D25] bg-[#5E3D25] text-white"
                        : passed
                          ? "border-[#5E3D25] bg-paper text-[#5E3D25]"
                          : "border-[#BDC1AF] bg-paper group-hover:border-[#5E3D25]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-balance font-ledger text-[14px] leading-snug xl:text-[15px]">{title}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          id="process-panel"
          aria-labelledby={`process-tab-${active}`}
          className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
        >
          <div
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-md lg:order-2"
          >
            {steps.map((item, index) => (
              <img
                key={item.title}
                src={item.image.src}
                srcSet={item.image.srcSet}
                sizes="(min-width: 1024px) 55vw, 100vw"
                alt={item.alt}
                aria-hidden={index === active ? undefined : "true"}
                loading="lazy"
                style={item.image.position ? { objectPosition: item.image.position } : undefined}
                className={`absolute inset-0 h-full w-full object-cover ${fade(index === active)}`}
              />
            ))}
          </div>

          <div className="flex flex-col lg:order-1 lg:py-1">
            <div className="grid">
              {steps.map((item, index) => (
                <div
                  key={item.title}
                  aria-hidden={index === active ? undefined : "true"}
                  className={`[grid-area:1/1] ${fade(index === active)}`}
                >
                  <p
                    aria-hidden="true"
                    className="font-fraunces text-[56px] leading-none text-[#BDC1AF] lg:text-[88px] xl:text-[104px]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-fraunces text-[24px] leading-tight sm:text-[28px] lg:mt-5 xl:text-[32px]">
                    <span className="sr-only">
                      Korak {index + 1} od {steps.length}:{" "}
                    </span>
                    {item.title}
                  </h3>
                  <p className="mt-2 font-ledger text-base text-[#5E3D25] xl:text-lg">{item.lead}</p>
                  <p className="mt-4 max-w-md text-pretty font-ledger text-[15px] leading-relaxed text-[#26272E]/80 xl:text-base">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-3 lg:mt-auto lg:pt-8">
              <button
                type="button"
                onClick={() => go(active - 1)}
                disabled={active === 0}
                aria-label="Prethodni korak"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#5E3D25]/40 text-[#5E3D25] transition-colors hover:bg-[#5E3D25]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25] disabled:pointer-events-none disabled:opacity-30"
              >
                <Icon name="arrowLeft" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(active + 1)}
                disabled={active === last}
                aria-label="Sledeći korak"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#5E3D25] text-white transition-colors hover:bg-[#4A3020] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25] disabled:pointer-events-none disabled:opacity-30"
              >
                <Icon name="arrowRight" className="h-5 w-5" />
              </button>
              {active < last && (
                <p className="ml-2 font-ledger text-[14px] leading-snug text-[#26272E]/70 xl:text-[15px]">
                  Sledeće: <span className="text-[#26272E]">{steps[active + 1].title}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomepageProcess;
