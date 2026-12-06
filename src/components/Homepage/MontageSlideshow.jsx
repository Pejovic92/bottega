import { useRef, useState } from "react";
import PropTypes from "prop-types";
import useInView from "../../hooks/useInView";
import Icon from "../Icon/Icon";
import { Ruler } from "./ProductCardFront";

// How long each photo is shown (ms). Keep it in step with the ruler's animation below.
const SLIDE_MS = 6000;

// A few photos in one frame, one slowly fading into the next (1s) every six seconds. Under the
// frame, a ruler in as many pieces as there are photos: the current photo's piece draws itself
// from left to right while it is shown, like the ruler on the product cards, the ones before it are
// drawn, the ones after it faint. Each piece is also a button that shows its photo. The ruler's
// animation is the clock: when it ends, the next photo comes, so the two never drift apart, and
// pausing it (the button on the right, or the frame leaving the screen) holds the photo too.
// The photos fade, they don't slide, so the frame stays calm next to the text. Only the photo on
// show is read out by screen readers, and nothing is announced when it changes.
// With reduced motion only the first photo is shown, still, without the ruler and the button.
// The photos are lazy, so they load only as the section comes near the screen.
// The frame takes the shape of the first photo, so photos of that shape are shown whole, never
// zoomed or cut; the photos should all share one shape. One of another shape fills the frame and
// loses its edges (`position` picks which part stays). `className` places the slideshow in the
// section's grid and sets its width; the height follows.
const MontageSlideshow = ({ slides, sizes, className }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { initial: false });
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused;
  const shown = reduced ? slides.slice(0, 1) : slides;

  return (
    <div ref={ref} role="group" aria-label="Fotografije sa montaže" className={`flex flex-col ${className}`}>
      <div
        className="relative overflow-hidden rounded-md"
        style={{ aspectRatio: `${slides[0].width} / ${slides[0].height}` }}
      >
        {shown.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            srcSet={slide.srcSet}
            sizes={sizes}
            alt={slide.alt}
            aria-hidden={i === index ? undefined : "true"}
            width={slide.width}
            height={slide.height}
            loading="lazy"
            style={slide.position ? { objectPosition: slide.position } : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${i === index ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      {!reduced && (
        <div className="mt-2 flex items-center gap-3">
          <ol className="flex flex-1 gap-2">
            {slides.map((slide, i) => (
              <li key={slide.src} className="flex-1">
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Fotografija ${i + 1} od ${slides.length}`}
                  aria-current={i === index ? "true" : undefined}
                  className="relative block w-full rounded-sm py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
                >
                  <Ruler className={i < index ? "" : "opacity-25"} />
                  {i === index && (
                    <span
                      aria-hidden="true"
                      onAnimationEnd={() => setIndex((index + 1) % slides.length)}
                      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                      className="absolute inset-x-0 top-2 block animate-[ruler-fill_linear_both]"
                    >
                      <Ruler className="" />
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Pokreni smenu fotografija" : "Zaustavi smenu fotografija"}
            className="-mr-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#5E3D25] transition-colors hover:bg-[#5E3D25]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
          >
            <Icon name={paused ? "play" : "pause"} className="h-[18px] w-[18px]" />
          </button>
        </div>
      )}
    </div>
  );
};

MontageSlideshow.propTypes = {
  slides: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string.isRequired,
      srcSet: PropTypes.string,
      alt: PropTypes.string.isRequired,
      width: PropTypes.number.isRequired,
      height: PropTypes.number.isRequired,
      position: PropTypes.string,
    }),
  ).isRequired,
  sizes: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default MontageSlideshow;
