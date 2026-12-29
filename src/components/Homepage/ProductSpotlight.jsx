import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import PropTypes from "prop-types";
import Icon from "../Icon/Icon";
import { everyProject } from "../../data/products";
import { CardFront, MORE_LINK_CLASSES, Ruler } from "./ProductCardFront";

// The photos' `sizes` in the mosaic on the back: the big one is about two thirds of the opened card
// (at most 640px wide) on phones and tablets, and about 400px in the left column on desktop; the
// small ones half that. The card uses them too, to load the photos ahead.
export const BIG_PHOTO_SIZES = "(min-width: 640px) 400px, 62vw";
export const SMALL_PHOTO_SIZES = "(min-width: 640px) 200px, 31vw";

const PERSPECTIVE = 2000;
const OPEN_MS = 1000;
const CLOSE_MS = 850;
// Where in the way back the card in the grid shows again, under the copy, which then fades out.
const LANDING = 0.9;
// How far (px) the card rises, and how much it grows (4%), before it sets off.
const LIFT = 14;
const SHADOW = "0 40px 90px -30px rgba(38, 39, 46, 0.55)";
const NO_SHADOW = "0 0 0 0 rgba(38, 39, 46, 0)";

// Where the card ends up: in the middle of the window, up to 640px wide (about one and a half
// desktop cards), with the card's proportions, so its front can simply be scaled up on the way. It
// never shrinks, so on phones, where the card is already as wide as the screen, it only moves to
// the middle.
// From 1024px wide (Tailwind's lg, hence innerWidth, as media queries count the scrollbar) the back
// lies on its side instead: up to 960px wide, photos on the left and the text on the right.
const targetBox = (card) => {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const margin = vw < 640 ? 16 : 32;
  const scale = Math.max(
    1,
    Math.min(640 / card.width, (vw - 2 * margin) / card.width, (vh - 2 * margin) / card.height),
  );
  // Whole pixels, so the opened card's text lands on the pixel grid.
  const width = Math.round(card.width * scale);
  const height = Math.round(card.height * scale);
  const landscape = window.innerWidth >= 1024;
  const backWidth = landscape ? Math.min(960, vw - 2 * margin) : width;
  return {
    scale: width / card.width,
    width,
    height,
    left: Math.round((vw - width) / 2),
    top: Math.round((vh - height) / 2),
    backWidth,
  };
};

// The transform that lays the box (in the middle, turned to its back) over the card in the grid,
// front up. All the keyframes list the same functions, so each one is animated on its own: the
// turn really goes from 0 to 180 degrees.
const overCard = (box, card, lifted = false) => {
  const dx = card.left + card.width / 2 - (box.left + box.width / 2);
  const dy = card.top + card.height / 2 - (box.top + box.height / 2) - (lifted ? LIFT : 0);
  const scale = (lifted ? 1.04 : 1) / box.scale;
  return `translate(${dx}px, ${dy}px) scale(${scale}) perspective(${PERSPECTIVE}px) rotateY(0deg)`;
};
const IN_THE_MIDDLE = `translate(0px, 0px) scale(1) perspective(${PERSPECTIVE}px) rotateY(180deg)`;

// The small labels over the two lists on the back.
const LABEL_CLASSES = "font-ledger text-[12px] uppercase tracking-[0.15em] text-[#5E3D25]";

// A line of the lists on the back: an icon from src/components/Icon/Icon.jsx and its text.
const DETAIL = PropTypes.shape({ icon: PropTypes.string.isRequired, text: PropTypes.string.isRequired });

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// A product card, opened: when clicked, it rises from the grid and flies to the middle of the
// screen while it turns over and grows, over the page dimmed and blurred behind it. Its back has a
// short description, a mosaic of three photos, a strip with what comes with every product, two
// lists and the buttons.
// The strip (free measuring, the 3D drawing, the lead time: `everyProject` in src/data/products.js)
// is the same on every card, so it stands apart from the lists: three cells side by side on the
// section's lighter green (#D3D5CA), each with a brown icon, a short title (Fraunces) and a note,
// split by thin lines. Text on the green 10:1, the notes (75%) 5.2:1, the icons 6.5:1.
// The lists are in two groups, each under a small letter-spaced brown label (h3, 8.6:1), the way
// the section's "Proizvodi" sits over its heading: "Izrađujemo", what this product is (`offer`),
// at the list's full size; then, past a thin line, "Materijal i okov" (`materials`: boards,
// hardware, lighting), mostly the same on every card, so it is a size smaller and lighter (75%,
// 6.1:1) and doesn't read as news on each card. Every line has a brown line icon.
// A few words of the description can be stressed (`emphasis`): brown Fraunces italic, like "vaš."
// under the hero (8.6:1 on the paper tone).
// Phones and tablets: the back is the card, grown, with everything in one column (the strip right
// under the photos) and the list in two where the card is wide enough (560px). Desktop: the back is
// wider than the card and lies on its side, the photos on the left (the big one above the two small
// ones) with the strip under them, like a fourth tile, and the text on the right, the buttons at the
// bottom; it shows up as the card turns, so the change of shape can't be seen.
// On screens no taller than a common laptop's (820px) the small photos are a little flatter (16:10),
// the spacing a little tighter and the text a size smaller (the list 14px, the description 15px),
// so even the longest list fits, buttons included, without scrolling inside. Tablets (sm to lg,
// one column, the lists in two) get the flatter small photos and the tighter spacing too, whatever
// their height, so the longest back still fits a 768×1024 screen.
// Where it can't (a long list on a phone), the back scrolls and the buttons stay on its bottom edge.
// It is a native modal <dialog>, like the quote questionnaire: the focus stays inside it, the page
// behind can't be scrolled or used, and it closes with Esc, the X, "Nazad" or a click on the blurred
// page; the card then flies back to its place and turns face up again. "Zatražite ponudu" closes it
// at once and opens the questionnaire with this product ticked.
// The flying card is a copy: its front is the grid card's front, scaled, so it starts exactly where
// and how the card was, raised and with its shadow if it was pointed at (the card itself is hidden
// meanwhile); its back is laid out at the full size.
// On the way back, just before it lands, the card in the grid shows again underneath (onLanding) and
// the copy fades out over it, so the swap can't be seen even if the card looks a little different
// by then (the copy keeps the ruler, the brown name and the slightly grown photo of the moment it
// was clicked).
// The page behind keeps its scrollbar's room while it can't be scrolled (scrollbar-gutter in
// index.css), so nothing shifts when the card opens or closes.
// Phones: the card is already as wide as the screen, so it moves to the middle without growing, and
// its back, which needs more room than the front there, is taller than the front (scrolling inside
// if the screen is short). With reduced motion the back just fades in, in the middle.
// Only the back (and its X) takes clicks; a click anywhere else is on the blurred page.
const ProductSpotlight = ({ product, getCardRect, getCardShadow, onLanding, onClosed, onRequestQuote }) => {
  const { title, about, emphasis, offer, materials, gallery } = product;
  // The description, with the words in `emphasis` (if any) cut out to be stressed.
  const at = emphasis ? about.indexOf(emphasis) : -1;
  const dialogRef = useRef(null);
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const facesRef = useRef([]);
  const headingRef = useRef(null);
  const headingId = useId();
  const [reduced] = useState(reducedMotion);
  // Once the card has arrived (with reduced motion, from the start) it is laid out flat, centred on
  // whole pixels, without the 3D turn: browsers draw a 3D-transformed layer as a picture and, at
  // fractional positions, smear it, which made the text blurry. It goes back to 3D just before it
  // flies back; both look the same, so the switch can't be seen.
  const [settled, setSettled] = useState(reduced);
  const [geometry, setGeometry] = useState(() => {
    const card = getCardRect();
    return { card, box: targetBox(card) };
  });
  // The card's shadow when it was clicked (its hover shadow, or none), for the copy to start with.
  const [startShadow] = useState(() => {
    const shadow = getCardShadow();
    return shadow && shadow !== "none" ? shadow : NO_SHADOW;
  });
  const geometryRef = useRef(geometry);
  geometryRef.current = geometry;
  const openAnimations = useRef([]);
  const closing = useRef(false);
  const closed = useRef(false);

  // The parent then removes the dialog (and with it the copy) and shows the card, in one frame.
  const finish = (after) => {
    if (closed.current) return;
    closed.current = true;
    onClosed(after);
  };

  const close = (after) => {
    if (closing.current) return;
    closing.current = true;
    // On to the questionnaire: no need to watch the card go back.
    if (after) {
      finish(after);
      return;
    }
    if (reduced) {
      dialogRef.current
        .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, fill: "forwards" })
        .finished.then(() => finish());
      return;
    }
    // Still on its way to the middle: go back the same way.
    const [cardAnimation] = openAnimations.current;
    if (cardAnimation?.playState === "running") {
      openAnimations.current.forEach((animation) => animation.reverse());
      cardAnimation.finished.then(() => finish());
      return;
    }
    // Turned in 3D again, as it was on arrival, so it can turn back.
    if (settled) flushSync(() => setSettled(false));
    // Back to where the card is now (the window may have changed size meanwhile).
    const { box } = geometryRef.current;
    const card = getCardRect();
    cardRef.current.animate([{ opacity: 1 }, { opacity: 1, offset: LANDING }, { opacity: 0 }], {
      duration: CLOSE_MS,
      fill: "forwards",
    });
    setTimeout(() => !closed.current && onLanding(), CLOSE_MS * LANDING);
    cardRef.current
      .animate(
        [
          { transform: IN_THE_MIDDLE, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
          { transform: overCard(box, card, true), offset: 0.82, easing: "cubic-bezier(0.33, 0, 0.67, 1)" },
          { transform: overCard(box, card) },
        ],
        { duration: CLOSE_MS, fill: "forwards" },
      )
      .finished.then(() => finish());
    backdropRef.current.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: CLOSE_MS * 0.7,
      delay: CLOSE_MS * 0.3,
      fill: "forwards",
    });
    facesRef.current.forEach((face) =>
      face?.animate([{ boxShadow: SHADOW }, { boxShadow: SHADOW, offset: 0.82 }, { boxShadow: NO_SHADOW }], {
        duration: CLOSE_MS,
        fill: "forwards",
      }),
    );
  };

  // Open: show the dialog, put the focus on the heading, and fly the card in. Before the first
  // paint, so the card never shows up in the middle unannounced.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    headingRef.current.focus({ preventScroll: true });
    const { box, card } = geometryRef.current;
    if (reduced) {
      openAnimations.current = [dialog.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" })];
    } else {
      openAnimations.current = [
        cardRef.current.animate(
          [
            { transform: overCard(box, card), easing: "cubic-bezier(0.33, 1, 0.68, 1)" },
            { transform: overCard(box, card, true), offset: 0.18, easing: "cubic-bezier(0.65, 0, 0.35, 1)" },
            { transform: IN_THE_MIDDLE },
          ],
          { duration: OPEN_MS, fill: "backwards" },
        ),
        backdropRef.current.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: OPEN_MS * 0.6,
          easing: "ease-out",
          fill: "backwards",
        }),
        ...facesRef.current.map((face) =>
          face.animate([{ boxShadow: startShadow }, { boxShadow: SHADOW, offset: 0.18 }, { boxShadow: SHADOW }], {
            duration: OPEN_MS,
            fill: "backwards",
          }),
        ),
      ];
    }
    const animations = openAnimations.current;
    // Arrived: lay it out flat. (A cancelled animation rejects `finished`, hence the catch.)
    if (!reduced) {
      animations[0].finished.then(() => !closing.current && setSettled(true)).catch(() => {});
    }
    return () => animations.forEach((animation) => animation.cancel());
  }, [reduced, startShadow]);

  // Esc: close the same way as the buttons. If the browser closes the dialog anyway (it does on a
  // second Esc in a row), tidy up without the animation.
  useEffect(() => {
    const dialog = dialogRef.current;
    const onCancel = (event) => {
      event.preventDefault();
      close();
    };
    const onClose = () => finish();
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onClose);
    };
  });

  // Keep the page behind from scrolling, and the card in the middle if the window changes size.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    const onResize = () => {
      const card = getCardRect();
      setGeometry({ card, box: targetBox(card) });
    };
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("resize", onResize);
    };
  }, [getCardRect]);

  const { box, card } = geometry;
  // On phones and tablets, the lists go in two columns only where the opened card is wide enough.
  const columns = box.width >= 560 ? "grid-cols-2 lg:grid-cols-1" : "";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={headingId}
      className="fixed inset-0 m-0 h-full max-h-none w-screen max-w-none overflow-hidden border-0 bg-transparent p-0 text-[#26272E] backdrop:bg-transparent"
    >
      <div
        ref={backdropRef}
        aria-hidden="true"
        onClick={() => close()}
        className="absolute inset-0 bg-[#26272E]/30 backdrop-blur-[6px]"
      />
      <div
        ref={cardRef}
        className={`pointer-events-none absolute ${settled ? "flex items-center justify-center" : "[transform-style:preserve-3d]"}`}
        style={{
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          transform: settled ? "none" : IN_THE_MIDDLE,
        }}
      >
        {/* Front: a copy of the grid card, at its size, scaled up to the box. */}
        {!reduced && (
          <div
            ref={(el) => (facesRef.current[0] = el)}
            inert=""
            className={`absolute left-0 top-0 flex origin-top-left flex-col rounded-md bg-[#F9F7F2] [backface-visibility:hidden] ${settled ? "hidden" : ""}`}
            style={{ width: card.width, height: card.height, transform: `scale(${box.scale})`, boxShadow: SHADOW }}
          >
            <CardFront {...product} lifted>
              <span className={MORE_LINK_CLASSES}>
                Saznajte više
                <Icon name="turn" className="h-4 w-4 rotate-[60deg]" />
              </span>
            </CardFront>
          </div>
        )}

        {/* Back */}
        <div
          ref={(el) => (facesRef.current[1] = el)}
          className={`pointer-events-auto flex max-h-[calc(100dvh-32px)] min-h-full flex-col overflow-y-auto overscroll-contain rounded-md bg-paper p-5 sm:p-8 lg:grid ${settled ? "relative shrink-0" : "absolute left-1/2 top-1/2 [backface-visibility:hidden]"} lg:min-h-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_auto_auto_auto_1fr] lg:gap-x-8`}
          style={{
            width: box.backWidth,
            transform: settled ? "none" : "translate(-50%, -50%) rotateY(180deg)",
            boxShadow: SHADOW,
          }}
        >
          <button
            type="button"
            aria-label="Zatvori"
            onClick={() => close()}
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#5E3D25] transition-colors hover:bg-[#5E3D25]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
          <h2
            id={headingId}
            ref={headingRef}
            tabIndex={-1}
            className="pr-10 font-fraunces text-[24px] leading-tight text-[#5E3D25] focus:outline-none sm:text-[30px] lg:col-start-2 lg:row-start-1"
          >
            {title}
          </h2>
          {/* shrink-0: it has no content of its own, so where the back scrolls it would be squeezed away. */}
          <Ruler className="mt-3 w-full shrink-0 lg:col-start-2 lg:row-start-2" />
          <p className="mt-4 text-pretty font-ledger text-[15px] leading-relaxed text-[#26272E]/80 sm:text-[16px] lg:col-start-2 lg:row-start-3 [@media(max-height:820px)]:mt-3 [@media(max-height:820px)]:sm:text-[15px]">
            {at < 0 ? (
              about
            ) : (
              <>
                {about.slice(0, at)}
                {/* Fraunces looks smaller than Ledger at the same size, hence 1.12em. */}
                <em className="font-fraunces text-[1.12em] italic text-[#5E3D25]">{emphasis}</em>
                {about.slice(at + emphasis.length)}
              </>
            )}
          </p>
          {/* The photos and the strip under them. On phones and tablets this wrapper doesn't count
              (display: contents), so they are items of the back's column like the rest; on desktop
              it is the left column. */}
          <div className="contents lg:col-start-1 lg:row-span-5 lg:row-start-1 lg:block lg:self-start">
            {/* Phones and tablets: the first photo big on the left, the other two stacked on the right.
                The small ones set the rows' height (4:3); the big one fills the space they leave, from
                a wrapper of its own, so it doesn't stretch the rows. Desktop: the big one (4:3) above
                the two small ones, in the left column. */}
            <div className="mt-5 grid grid-cols-3 gap-2 sm:max-lg:mt-4 lg:mt-0 lg:grid-cols-2 [@media(max-height:820px)]:mt-4 [@media(max-height:820px)]:lg:mt-0">
              {gallery.map((photo, index) => {
                const img = (
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes={index === 0 ? BIG_PHOTO_SIZES : SMALL_PHOTO_SIZES}
                    alt={photo.alt}
                    width={1280}
                    height={960}
                    className={`w-full rounded-sm object-cover ${index === 0 ? "absolute inset-0 h-full" : "aspect-[4/3] sm:max-lg:aspect-[16/10] [@media(max-height:820px)]:aspect-[16/10]"}`}
                  />
                );
                return index === 0 ? (
                  <div key={photo.src} className="relative col-span-2 row-span-2 lg:row-span-1 lg:aspect-[4/3]">
                    {img}
                  </div>
                ) : (
                  <div key={photo.src}>{img}</div>
                );
              })}
            </div>
            {/* On desktop as wide as the mosaic and as far below it as its photos are apart. */}
            <ul className="mt-4 grid shrink-0 grid-cols-3 rounded-sm bg-[#D3D5CA] py-3 lg:mt-2 [@media(max-height:820px)]:py-2.5">
              {everyProject.map(({ icon, title, note }) => (
                <li
                  key={title}
                  className="flex flex-col items-center border-l border-[#26272E]/15 px-2 text-center first:border-l-0"
                >
                  <Icon name={icon} className="h-6 w-6 text-[#5E3D25]" />{" "}
                  <span className="mt-1.5 font-fraunces text-[15px] leading-tight sm:text-[16px]">{title}</span>{" "}
                  <span className="mt-0.5 font-ledger text-[13px] leading-snug text-[#26272E]/75">{note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 sm:max-lg:mt-4 lg:col-start-2 lg:row-start-4 [@media(max-height:820px)]:mt-4">
            <h3 className={LABEL_CLASSES}>Izrađujemo</h3>
            <ul
              className={`mt-2.5 grid gap-x-6 gap-y-2.5 font-ledger text-[15px] sm:max-lg:gap-y-2 leading-snug text-[#26272E]/80 [@media(max-height:820px)]:mt-2 [@media(max-height:820px)]:gap-y-1.5 [@media(max-height:820px)]:text-[14px] ${columns}`}
            >
              {offer.map(({ icon, text }) => (
                <li key={text} className="flex gap-3">
                  <Icon name={icon} className="h-5 w-5 text-[#5E3D25]" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-4 border-t border-[#26272E]/15 pt-3.5 sm:max-lg:mt-3 sm:max-lg:pt-3 [@media(max-height:820px)]:mt-3 [@media(max-height:820px)]:pt-3">
              <h3 className={LABEL_CLASSES}>Materijal i okov</h3>
              <ul
                className={`mt-2.5 grid gap-x-6 gap-y-1.5 font-ledger text-[14px] leading-snug text-[#26272E]/75 [@media(max-height:820px)]:mt-2 [@media(max-height:820px)]:gap-y-1 ${columns}`}
              >
                {materials.map(({ icon, text }) => (
                  <li key={text} className="flex gap-2.5">
                    <Icon name={icon} className="h-[18px] w-[18px] text-[#5E3D25]" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {/* Where the back scrolls (phones), the buttons stay at its bottom edge, over the list. */}
          <div className="sticky -bottom-5 -mx-5 -mb-5 mt-auto flex flex-wrap items-center justify-between gap-x-6 gap-y-3 bg-paper px-5 pb-5 pt-6 sm:max-lg:pt-5 sm:-bottom-8 sm:-mx-8 sm:-mb-8 sm:px-8 sm:pb-8 lg:static lg:col-start-2 lg:row-start-5 lg:m-0 lg:self-end lg:bg-transparent lg:p-0 lg:pt-6 [@media(max-height:820px)]:pt-5">
            <button
              type="button"
              onClick={() => close(() => onRequestQuote(title))}
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#5E3D25] px-6 font-ledger text-[15px] font-bold text-white transition-colors hover:bg-[#4A2F1C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
            >
              Zatražite ponudu
            </button>
            <button
              type="button"
              onClick={() => close()}
              className="inline-flex items-center gap-2 py-2 font-ledger text-[15px] font-bold text-[#5E3D25] underline-offset-[6px] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
            >
              <Icon name="turn" className="h-4 w-4 -scale-x-100" />
              Nazad
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
};

ProductSpotlight.propTypes = {
  product: PropTypes.shape({
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    image: PropTypes.object.isRequired,
    alt: PropTypes.string.isRequired,
    about: PropTypes.string.isRequired,
    emphasis: PropTypes.string,
    offer: PropTypes.arrayOf(DETAIL).isRequired,
    materials: PropTypes.arrayOf(DETAIL).isRequired,
    gallery: PropTypes.arrayOf(
      PropTypes.shape({ src: PropTypes.string.isRequired, srcSet: PropTypes.string, alt: PropTypes.string.isRequired }),
    ).isRequired,
  }).isRequired,
  // The grid card's current position and size (a DOMRect).
  getCardRect: PropTypes.func.isRequired,
  getCardShadow: PropTypes.func.isRequired,
  // Called just before the copy lands on the card, which should then show again.
  onLanding: PropTypes.func.isRequired,
  // Called once it has closed, with what to do next, if anything.
  onClosed: PropTypes.func.isRequired,
  onRequestQuote: PropTypes.func.isRequired,
};

export default ProductSpotlight;
