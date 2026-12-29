import { useRef } from "react";
import PropTypes from "prop-types";
import useInView from "../../hooks/useInView";
import Icon from "../Icon/Icon";
import MontageSlideshow from "./MontageSlideshow";
import wardrobe800 from "../../assets/installations/wardrobe-led-800.jpg";
import wardrobe1280 from "../../assets/installations/wardrobe-led-1280.jpg";
import slats800 from "../../assets/installations/slat-panel-800.jpg";
import slats1280 from "../../assets/installations/slat-panel-1280.jpg";
import hallway800 from "../../assets/installations/hallway-800.jpg";
import hallway1280 from "../../assets/installations/hallway-1280.jpg";
import tvWall800 from "../../assets/installations/tv-wall-800.jpg";
import tvWall1280 from "../../assets/installations/tv-wall-1280.jpg";
import tallUnit800 from "../../assets/installations/tall-unit-800.jpg";
import tallUnit1280 from "../../assets/installations/tall-unit-1280.jpg";
import kitchen800 from "../../assets/installations/kitchen-white-800.jpg";
import kitchen1280 from "../../assets/installations/kitchen-white-1280.jpg";

// The slideshow's photos: Bottega's own installations, photographed on site by the user, all 3:4
// portrait. The originals are in src/assets/radovi, which isn't committed; these are 800 and
// 1280px wide copies. One room or piece after another (wardrobe, a tall kitchen unit, the slats
// being made, a hallway with slats, a TV wall, a corner kitchen), opening with the brightest one,
// since it is also the only one shown with reduced motion. The slats photo is retouched (a vacuum
// cleaner and the corner of a bed removed, letvice-obradjena.jpeg in radovi); the rest are as
// taken. The slideshow's frame is 3:4 like them, so they are shown whole; new photos should be
// 3:4 portrait too (cropped to it if need be).
const slide = (small, large, alt) => ({
  src: large,
  srcSet: `${small} 800w, ${large} 1280w`,
  width: 1280,
  height: 1707,
  alt,
});
const slides = [
  slide(
    wardrobe800,
    wardrobe1280,
    "Plakar u montaži: bela unutrašnjost sa LED osvetljenjem i liftovima za garderobu, alat na policama",
  ),
  slide(
    tallUnit800,
    tallUnit1280,
    "Visoki kuhinjski element u dekoru hrasta, sa nišama za ugradne aparate i vratima od zatamnjenog stakla, iza kojih je polica za vino",
  ),
  slide(slats800, slats1280, "Panel od letvica u dekoru hrasta na radnom stolu, sa stegom, skalpelom i aku-bušilicom"),
  slide(
    hallway800,
    hallway1280,
    "Predsoblje u montaži: visoki ormar i niša sa policama za obuću, obložena letvicama u dekoru hrasta",
  ),
  slide(tvWall800, tvWall1280, "TV zid u montaži: niska komoda, visoki element i viseći elementi u sivom dekoru"),
  slide(
    kitchen800,
    kitchen1280,
    "Ugaona kuhinja u montaži: bela tela elemenata, radna ploča u dekoru hrasta sa sudoperom, fioke i visoki element sa bočnom stranom u dekoru hrasta",
  ),
];

// What you can count on at Bottega, as promises rather than values: each one is something the rest
// of the site backs up (the product cards' lists, the process steps). Draft text, to be refined.
const promises = [
  {
    icon: "talk",
    title: "Sa vama, ne umesto vas",
    text: "Slušamo kako živite i šta vam treba, predlažemo ono što iz iskustva znamo da radi, a poslednja reč je uvek vaša.",
  },
  {
    icon: "budget",
    title: "Za svaki budžet",
    text: "Materijale i okov birate vi, prema budžetu. Sve što nudimo je provereno, a mi otvoreno kažemo gde se ušteda isplati, a gde ne.",
  },
  {
    icon: "cube",
    title: "Bez iznenađenja",
    text: "Pre izrade dobijate 3D prikaz i ponudu sa cenom i rokom, pa tačno znate šta dobijate, koliko košta i kada stiže.",
  },
  {
    icon: "tool",
    title: "Tu smo i posle",
    text: "Ako posle montaže treba podesiti vrata ili fioke, ili vam kasnije zatreba još nešto, dovoljno je da se javite.",
  },
];

// One promise: a brown line icon on a disc of the products' lighter green, the title and a
// sentence. It fades in and rises once it has scrolled a bit into view, the right-hand one of a
// row a little after the left-hand one.
const PromiseItem = ({ icon, title, text, delay }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { initial: false, once: true, rootMargin: "0px 0px -10% 0px" });

  return (
    <li
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      className={inView ? "motion-safe:animate-[fade-up_0.8s_ease-out_both]" : "motion-safe:opacity-0"}
    >
      <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D3D5CA]">
        <Icon name={icon} className="h-[22px] w-[22px] text-[#5E3D25]" />
      </span>
      <h3 className="mt-4 font-fraunces text-[20px] leading-snug xl:text-[22px]">{title}</h3>
      <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-[#26272E]/80 xl:text-[16px]">{text}</p>
    </li>
  );
};

PromiseItem.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  delay: PropTypes.number.isRequired,
};

// Why Bottega: after "Zašto nameštaj po meri?" (why made to measure) and the products (what), why
// this maker rather than another, before the process (how). It replaces three older sections that
// said much the same in three different looks: "Savršenstvo u dizajnu i izradi" on a dark wardrobe
// photo, a light blue band, and five values (Kvalitet, Funkcionalnost…) next to a second wardrobe
// photo. Those components are still in src/components/About, no longer rendered.
// The heading and a short intro, then four promises with an icon each, and a slideshow of photos
// from installations (MontageSlideshow): Bottega at work, rather than any one product, which the
// cards above already show.
// The photos are shown whole, in their own 3:4 portrait shape, so the frame's width sets its
// height. Phones: the heading and the intro, the photos across the full width, then the promises
// one under the other. Tablets: the photos centred at 28rem (full width would make them taller
// than the screen), the promises two by two. Desktop: the photos on the left and the text on the
// right, the mirror image of the "Zašto nameštaj po meri?" split above, with the promises in a
// two-by-two grid instead of a list under lines, so the two don't look alike. The photos get two
// fifths below 1280px (any less and the promises' columns would be too narrow for their titles)
// and 440px from there, so they fit on a laptop screen; the shorter of the two sides is centred
// against the other (the empty first and last grid rows take up the difference).
// Text: #26272E, the intro and the promises at 80% (7.4:1 on #F9F7F2).
// The heading and the intro fade in and rise once they have scrolled a bit into view, then each
// promise, once, like the product cards; with reduced motion it is all simply there.
const HomepageWhyBottega = () => {
  const introRef = useRef(null);
  const introInView = useInView(introRef, { initial: false, once: true, rootMargin: "0px 0px -10% 0px" });

  return (
    <section
      id="zasto-bottega"
      aria-labelledby="zasto-bottega-naslov"
      className="bg-[#F9F7F2] py-16 font-ledger text-[#26272E] lg:py-24"
    >
      <div className="page-container grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-12 lg:gap-y-0 xl:grid-cols-[440px_minmax(0,1fr)] xl:gap-x-16">
        <div
          ref={introRef}
          className={`lg:col-start-2 lg:row-start-2 ${introInView ? "motion-safe:animate-[fade-up_1s_ease-out_both]" : "motion-safe:opacity-0"}`}
        >
          <h2
            id="zasto-bottega-naslov"
            className="font-fraunces text-[26px] leading-tight sm:text-[30px] lg:text-[34px] xl:text-[40px]"
          >
            Zašto Bottega?
          </h2>
          <p className="mt-4 max-w-[34em] text-pretty text-[16px] leading-relaxed text-[#26272E]/80 xl:text-[17px]">
            Nameštaj po meri pravi mnogo radionica. Razlika je u tome kako se radi sa vama.
          </p>
        </div>

        <MontageSlideshow
          slides={slides}
          sizes="(min-width: 1280px) 440px, (min-width: 1024px) 40vw, (min-width: 640px) 448px, 100vw"
          className="w-full sm:mx-auto sm:max-w-md lg:col-start-1 lg:row-span-4 lg:row-start-1 lg:mx-0 lg:max-w-none lg:self-center"
        />

        <ul className="grid gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:col-start-2 lg:row-start-3 lg:mt-12 xl:gap-x-12">
          {promises.map((promise, index) => (
            <PromiseItem key={promise.title} {...promise} delay={(index % 2) * 150} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomepageWhyBottega;
