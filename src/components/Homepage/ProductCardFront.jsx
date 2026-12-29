import PropTypes from "prop-types";

// A ruler like the one on the logo's "tt" and in the statement band: a base line with a tick every
// 8px, every fourth one longer. Drawn with gradients, so it stretches to any width.
const brown = "#5E3D25";
const rulerStyle = {
  backgroundImage: [
    `linear-gradient(${brown}, ${brown})`,
    `repeating-linear-gradient(to right, ${brown} 0 1px, transparent 1px 32px)`,
    `repeating-linear-gradient(to right, ${brown} 0 1px, transparent 1px 8px)`,
  ].join(", "),
  backgroundSize: "100% 1px, 100% 9px, 100% 5px",
  backgroundRepeat: "no-repeat",
};

// `thick` draws the base line 2px instead of 1px (the ticks stay as they are): the stretch of the
// process section's ruler already travelled.
const thickRulerStyle = { ...rulerStyle, backgroundSize: "100% 2px, 100% 9px, 100% 5px" };

export const Ruler = ({ className, thick = false }) => (
  <span aria-hidden="true" style={thick ? thickRulerStyle : rulerStyle} className={`block h-[9px] ${className}`} />
);

Ruler.propTypes = { className: PropTypes.string.isRequired, thick: PropTypes.bool };

// The look of the "Saznajte više" line at the bottom of the front: the real button on the card,
// and its copy on the card that flies to the middle of the screen. It sits on the card's bottom
// edge (mt-auto), so the lines of a row stay level when one card's sentence is a line longer.
export const MORE_LINK_CLASSES =
  "mt-auto inline-flex items-center gap-2 font-ledger text-[15px] font-bold text-[#5E3D25] underline decoration-[#5E3D25]/45 decoration-1 underline-offset-[6px] transition-colors";

// The front of a product card, inside a flex column on the card's off-white: the photo, the ruler
// along its bottom edge, the name, the sentence and `children` (the "Saznajte više" line). On hover
// of the card (the `group`) the ruler draws itself from left to right, as if the piece were being
// measured, the name turns brown (9.3:1 on #F9F7F2) and the photo slowly grows a little (4%) within
// its frame; with reduced motion the photo stays as it is. `lifted` shows them that way for good:
// the copy of the card that flies to the middle of the screen (ProductSpotlight) has just been
// clicked.
export const CardFront = ({ title, text, image, alt, lifted = false, children }) => (
  <>
    <div className="overflow-hidden rounded-t-md">
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
        alt={alt}
        width={1280}
        height={960}
        loading={lifted ? "eager" : "lazy"}
        className={`aspect-[4/3] w-full object-cover ${lifted ? "scale-[1.04]" : "motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"}`}
      />
    </div>
    <div className="relative">
      <Ruler
        className={`absolute left-5 right-5 top-0 lg:left-6 lg:right-6 ${lifted ? "" : "[clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)] motion-safe:transition-[clip-path] motion-safe:duration-700 motion-safe:ease-out"}`}
      />
    </div>
    <div className="flex flex-1 flex-col items-start p-5 lg:p-6">
      <h3
        className={`font-fraunces text-[22px] leading-tight xl:text-[24px] ${lifted ? "text-[#5E3D25]" : "transition-colors duration-300 group-hover:text-[#5E3D25]"}`}
      >
        {title}
      </h3>
      <p className="mb-4 mt-2 font-ledger text-[15px] leading-relaxed text-[#26272E]/80">{text}</p>
      {children}
    </div>
  </>
);

CardFront.propTypes = {
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  image: PropTypes.shape({ src: PropTypes.string.isRequired, srcSet: PropTypes.string }).isRequired,
  alt: PropTypes.string.isRequired,
  lifted: PropTypes.bool,
  children: PropTypes.node.isRequired,
};
