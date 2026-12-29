import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import PropTypes from "prop-types";
import useInView from "../../hooks/useInView";
import { products } from "../../data/products";
import Icon from "../Icon/Icon";
import { CardFront, MORE_LINK_CLASSES, Ruler } from "./ProductCardFront";
import ProductSpotlight, { BIG_PHOTO_SIZES, SMALL_PHOTO_SIZES } from "./ProductSpotlight";

// Starts loading the photos on a card's back as soon as the card is pointed at or focused, so
// they are there by the time it has turned.
const preloadGallery = (gallery) =>
  gallery.forEach((photo, index) => {
    const img = new Image();
    img.sizes = index === 0 ? BIG_PHOTO_SIZES : SMALL_PHOTO_SIZES;
    img.srcset = photo.srcSet;
    img.src = photo.src;
  });

// One card: the photo on top, then the name and a sentence (CardFront, with the ruler that draws
// itself on hover). It fades in and rises once when it scrolls into view, a little after the cards
// to its left on the same row.
// At rest it has a faint shadow, just enough to lift it off the green. Pointed at, it also rises a
// little (4px) with a deeper, softer shadow under it, the first bit of what it does when clicked
// (it rises further, then flies off), so it reads as something that can be picked up. With reduced
// motion it only gets the shadow.
// The whole front is one button ("Saznajte više"): it opens the card in the middle of the screen
// (ProductSpotlight), where it turns over to its back. Meanwhile the card is hidden here, as if it
// had been picked up; it shows again as the flying copy lands on it and fades out, so the swap
// can't be seen, and then it gets the focus back. With reduced motion nothing flies, so the card
// stays in place.
// `large`: "closed", "open", or "landing" (the copy is coming down on the card).
const ProductCard = ({
  title,
  text,
  image,
  alt,
  offer,
  materials,
  about,
  emphasis,
  gallery,
  delay,
  onRequestQuote,
}) => {
  const ref = useRef(null);
  const cardRef = useRef(null);
  const inView = useInView(ref, { initial: false, once: true, rootMargin: "0px 0px -10% 0px" });
  const [large, setLarge] = useState("closed");
  const moreRef = useRef(null);
  // Whether the card has been opened yet, so the focus isn't moved when the page loads.
  const opened = useRef(false);
  // What to do once it has closed (open the questionnaire).
  const afterClose = useRef(null);
  const preloaded = useRef(false);

  const open = () => {
    opened.current = true;
    setLarge("open");
  };

  // The card as it is now, raised and with its shadow if it's pointed at, so the copy that flies
  // off starts from exactly there.
  const getCardRect = useCallback(() => cardRef.current.getBoundingClientRect(), []);
  const getCardShadow = useCallback(() => getComputedStyle(cardRef.current).boxShadow, []);
  // flushSync: the card shows (or the copy goes) in the very frame the animation asks for.
  const onLanding = useCallback(() => flushSync(() => setLarge("landing")), []);
  const onClosed = useCallback((after) => {
    afterClose.current = after;
    flushSync(() => setLarge("closed"));
  }, []);

  const preload = () => {
    if (preloaded.current) return;
    preloaded.current = true;
    preloadGallery(gallery);
  };

  useEffect(() => {
    if (!opened.current || large !== "closed") return;
    moreRef.current?.focus({ preventScroll: true });
    afterClose.current?.();
    afterClose.current = null;
  }, [large]);

  return (
    <li
      ref={ref}
      style={{ animationDelay: `${delay}ms` }}
      onPointerEnter={preload}
      onFocus={preload}
      className={`group flex w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4rem)/3)] ${inView ? "motion-safe:animate-[fade-up_0.8s_ease-out_both]" : "motion-safe:opacity-0"}`}
    >
      <div
        ref={cardRef}
        className={`relative flex w-full flex-col rounded-md bg-[#F9F7F2] shadow-[0_1px_3px_rgba(38,39,46,0.08)] transition-[transform,box-shadow] duration-300 ease-out group-hover:shadow-[0_16px_36px_-18px_rgba(38,39,46,0.45)] motion-safe:group-hover:-translate-y-1 ${large === "open" ? "motion-safe:invisible" : ""}`}
      >
        <CardFront title={title} text={text} image={image} alt={alt}>
          {/* Its clickable area (::after) covers the whole front of the card. */}
          <button
            ref={moreRef}
            type="button"
            aria-haspopup="dialog"
            onClick={open}
            className={`${MORE_LINK_CLASSES} after:absolute after:inset-0 after:rounded-md hover:decoration-[#5E3D25] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#5E3D25] group-hover:decoration-[#5E3D25]`}
          >
            Saznajte više
            <span className="sr-only">, {title}</span>
            <Icon
              name="turn"
              className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:rotate-[60deg]"
            />
          </button>
        </CardFront>
      </div>

      {large !== "closed" &&
        createPortal(
          <ProductSpotlight
            product={{ title, text, image, alt, offer, materials, about, emphasis, gallery }}
            getCardRect={getCardRect}
            getCardShadow={getCardShadow}
            onLanding={onLanding}
            onClosed={onClosed}
            onRequestQuote={onRequestQuote}
          />,
          document.body,
        )}
    </li>
  );
};

// A line of the lists on the card's back (the shape ProductSpotlight checks).
const DETAIL = PropTypes.shape({ icon: PropTypes.string.isRequired, text: PropTypes.string.isRequired });

ProductCard.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  image: PropTypes.shape({ src: PropTypes.string.isRequired, srcSet: PropTypes.string, thumb: PropTypes.string })
    .isRequired,
  alt: PropTypes.string.isRequired,
  offer: PropTypes.arrayOf(DETAIL).isRequired,
  materials: PropTypes.arrayOf(DETAIL).isRequired,
  about: PropTypes.string.isRequired,
  emphasis: PropTypes.string,
  gallery: PropTypes.arrayOf(PropTypes.shape({ src: PropTypes.string.isRequired, srcSet: PropTypes.string }))
    .isRequired,
  delay: PropTypes.number.isRequired,
  onRequestQuote: PropTypes.func.isRequired,
};

// A grid of equal cards on the hero's lighter green, so the section stands apart from the
// off-white band above and the photo section below. Phones get one column, tablets two, desktop
// three. The cards wrap and centre, so a last row that isn't full sits in the middle instead of
// leaving a gap on the right. The hero's "Pogledajte šta pravimo" link and the footer's
// product links lead here (#proizvodi).
// No product is the main one, so every card gets the same size, photo format and about the same
// length of text. The list (and where the photos come from) is in src/data/products.js, shared
// with the footer and the quote form.
// Above the cards, the heading and one sentence (draft text), left-aligned and lined up with the
// cards. Over the heading, "Proizvodi" in small brown letter-spaced capitals, like the header's
// link that leads here. On desktop they share the cards' three columns and gap: the heading over
// the first card, the sentence over the third, their last lines level; on small desktops, where
// one column is too narrow for it, the sentence spans the second and third. On phones and tablets
// the sentence follows the heading. A ruler across the full width (the one on the cards and in the
// process section, faint) closes the intro off from the cards. (It used to be a small centred
// heading, which looked lost over the wide row of cards and matched the process section's.)
// Text: #26272E, the sentence at 80% (6.0:1 on #D3D5CA), the brown line 6.5:1; the ruler is
// decorative.
// The intro and its ruler fade in and rise once it has scrolled a bit into view, once, like the
// cards.
const HomepageProducts = ({ onRequestQuote }) => {
  const introRef = useRef(null);
  const introInView = useInView(introRef, { initial: false, once: true, rootMargin: "0px 0px -10% 0px" });

  return (
    <section id="proizvodi" aria-labelledby="proizvodi-naslov" className="bg-[#D3D5CA] py-16 text-[#26272E] lg:py-24">
      <div className="page-container">
        <div
          ref={introRef}
          className={introInView ? "motion-safe:animate-[fade-up_1s_ease-out_both]" : "motion-safe:opacity-0"}
        >
          <div className="grid gap-4 lg:grid-cols-3 lg:items-end lg:gap-8">
            <div>
              <p className="font-ledger text-[13px] uppercase tracking-[0.15em] text-[#5E3D25]">Proizvodi</p>
              <h2
                id="proizvodi-naslov"
                className="mt-3 font-fraunces text-[26px] leading-tight sm:text-[30px] lg:text-[34px] xl:text-[40px]"
              >
                Šta pravimo
              </h2>
            </div>
            <p className="max-w-[30em] text-balance font-ledger text-[16px] leading-relaxed text-[#26272E]/80 lg:col-span-2 xl:col-span-1 xl:col-start-3 xl:max-w-none xl:text-pretty xl:text-[17px]">
              Za svaku prostoriju u stanu ili kući, pa i za kancelariju. Svaki komad crtamo i pravimo
              po meri mesta na kom će stajati.
            </p>
          </div>
          <Ruler className="mt-7 opacity-40 lg:mt-10" />
        </div>

        <ul className="mt-10 flex flex-wrap justify-center gap-6 lg:mt-14 lg:gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={product.title}
              {...product}
              delay={(index % 3) * 120}
              onRequestQuote={onRequestQuote}
            />
          ))}
        </ul>
      </div>
    </section>
  );
};

HomepageProducts.propTypes = {
  // Opens the quote questionnaire with the given product ticked.
  onRequestQuote: PropTypes.func.isRequired,
};

export default HomepageProducts;
