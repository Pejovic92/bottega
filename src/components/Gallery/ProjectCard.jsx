import PropTypes from "prop-types";
import { Link } from "react-router";
import Icon from "../Icon/Icon";
import { Ruler } from "../Homepage/ProductCardFront";
import { describeMedia } from "../../data/projects";

// One project, in the gallery (/radovi) and in the home page's "Naši radovi": its cover in the 3:4
// portrait shape of Bottega's own photos, with the number of photos on a small dark tag in its
// corner, and a camera after it if the project has a video too (white on #26272E at 80%, over any
// photo at least 7:1), the ruler under it, then the title and, smaller, the town and the kind of
// furniture. The same on phones and desktop; only the sizes change. The whole card is one link,
// to the project's photos (/radovi/<slug>, opened over the gallery). On hover or focus the photo
// comes a little closer and the ruler draws itself from left to right, as on the product cards,
// and the title turns brown (9.3:1 on #F9F7F2).
// The cover's alt is empty and the tag is hidden from screen readers: the link's own text (title,
// town, kind, then "3 fotografije i video") says what it leads to. `heading` is the title's level
// in the page (h2 on the gallery, h3 under the home page's heading). `preventScrollReset` keeps
// the page where it is when the project opens over it.
// `door` (optional) puts a sliding door over the cover: a panel in the products' lighter green
// (#D3D5CA, the colour the cover shows while it loads) with a dark edge, like a wardrobe's sliding
// door with its profile. While `door` is false it covers the photo; when it turns true it slides
// away to the right (1.2s, easing in and out like a real door, after `doorDelay` ms) and stays
// out of sight. With reduced motion there is no door.
const ProjectCard = ({
  project,
  sizes,
  heading: Heading = "h3",
  preventScrollReset = false,
  door,
  doorDelay = 0,
}) => {
  const cover = project.media[0];
  const photos = project.media.filter((item) => item.type === "photo").length;
  const hasVideo = photos < project.media.length;

  return (
    <Link
      to={`/radovi/${project.slug}`}
      state={{ fromSite: true }}
      preventScrollReset={preventScrollReset}
      className="group block rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E3D25]"
    >
      <span className="relative block overflow-hidden rounded-md bg-[#D3D5CA]">
        <img
          src={cover.src}
          srcSet={cover.srcSet}
          sizes={sizes}
          alt=""
          width={cover.width}
          height={cover.height}
          loading="lazy"
          className="aspect-[3/4] w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-visible:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[#26272E]/80 py-1 pl-2 pr-2.5 font-ledger text-[13px] leading-none text-white"
        >
          <Icon name="photo" className="h-4 w-4" />
          {photos}
          {hasVideo && <Icon name="video" className="ml-1 h-4 w-4" />}
        </span>
        {door !== undefined && (
          <span
            aria-hidden="true"
            style={{ animationDelay: `${doorDelay}ms` }}
            className={`pointer-events-none absolute inset-0 hidden bg-[#D3D5CA] motion-safe:block ${door ? "motion-safe:animate-[door-slide_1.2s_cubic-bezier(0.65,0,0.35,1)_both]" : ""}`}
          >
            <span className="absolute inset-y-0 left-0 w-1 bg-[#26272E]/70 shadow-[-6px_0_14px_rgba(38,39,46,0.3)]" />
          </span>
        )}
      </span>
      <Ruler className="mt-3 [clip-path:inset(0_100%_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)] motion-safe:transition-[clip-path] motion-safe:duration-700 motion-safe:ease-out" />
      <Heading className="mt-2 font-fraunces text-[17px] leading-snug transition-colors duration-300 group-hover:text-[#5E3D25] sm:text-[20px] xl:text-[22px]">
        {project.title}
      </Heading>
      <span className="mt-1 block font-ledger text-[13px] text-[#26272E]/80 sm:text-[14px]">
        {project.place}
        <span aria-hidden="true"> · </span>
        <span className="sr-only">, </span>
        {project.category}
        <span className="sr-only">, {describeMedia(project.media)}</span>
      </span>
    </Link>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    slug: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    place: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    media: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf(["photo", "video"]).isRequired,
        src: PropTypes.string.isRequired,
        srcSet: PropTypes.string,
        width: PropTypes.number.isRequired,
        height: PropTypes.number.isRequired,
      }),
    ).isRequired,
  }).isRequired,
  sizes: PropTypes.string.isRequired,
  heading: PropTypes.oneOf(["h2", "h3"]),
  preventScrollReset: PropTypes.bool,
  door: PropTypes.bool,
  doorDelay: PropTypes.number,
};

export default ProjectCard;
