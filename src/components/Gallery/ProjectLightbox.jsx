import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import Icon from "../Icon/Icon";
import { describeMedia } from "../../data/projects";

// How far (px) a finger has to move sideways over the photo to turn to the next one.
const SWIPE_MIN = 40;

const roundButton =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:bg-transparent";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// "Fotografija 2 od 5" or "Video, 2 od 5": a small picture's label, and what is announced when the
// project view turns to it.
const itemLabel = (item, index, count) =>
  item.type === "video" ? `Video, ${index + 1} od ${count}` : `Fotografija ${index + 1} od ${count}`;

// A video in the project view. It sits whole in the middle, like the photos, in a box of exactly
// its own shape (worked out from the space it has, with container query units), so its buttons sit
// on the video itself and not on the dark around it. It has no sound, so it plays muted.
// It starts by itself when the visitor comes to it and loops; moving on pauses it, and coming
// back carries on. While it plays, a small pause button sits in its corner; while it is paused, a
// large play button in its middle. A click on the video does the same. With reduced motion it
// never starts by itself: it shows its first frame and the play button. It loads only when it is
// first played (preload="none"); until then the poster shows.
const LightboxVideo = ({ item, active, className }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!active) video.pause();
    else if (!reducedMotion()) video.play().catch(() => {});
  }, [active]);

  const toggle = () => {
    const video = ref.current;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div
      aria-hidden={active ? undefined : "true"}
      className={`absolute inset-0 flex items-center justify-center [container-type:size] sm:inset-x-8 lg:inset-x-16 ${className}`}
    >
      <div
        className="relative"
        style={{
          width: `min(100cqw, 100cqh * ${item.width / item.height})`,
          height: `min(100cqh, 100cqw * ${item.height / item.width})`,
        }}
      >
        <video
          ref={ref}
          src={item.src}
          poster={item.poster}
          width={item.width}
          height={item.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={item.alt}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onClick={toggle}
          className="h-full w-full cursor-pointer"
        />
        {/* One button that moves and changes, rather than two that swap, so it keeps the focus. */}
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Zaustavi video" : "Pusti video"}
          className={`absolute flex items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${playing ? "bottom-3 right-3 h-10 w-10 bg-[#26272E]/75 text-white hover:bg-[#26272E]" : "left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 bg-white/90 text-[#26272E] shadow-lg hover:bg-white"}`}
        >
          <Icon name={playing ? "pause" : "play"} className={playing ? "h-5 w-5" : "ml-1 h-7 w-7"} />
        </button>
      </div>
    </div>
  );
};

LightboxVideo.propTypes = {
  item: PropTypes.shape({
    src: PropTypes.string.isRequired,
    poster: PropTypes.string.isRequired,
    alt: PropTypes.string.isRequired,
    width: PropTypes.number.isRequired,
    height: PropTypes.number.isRequired,
  }).isRequired,
  active: PropTypes.bool.isRequired,
  className: PropTypes.string.isRequired,
};

// One project's photos (and its video, if it has one), over the whole screen, in a native
// <dialog> (it keeps the focus inside, Esc closes it and the page behind can't be used or
// scrolled). Dark (#26272E, the text colour), so the photos stand out and nothing else competes
// with them; the text on it is white (14.6:1), the smaller lines at 70% (8.0:1).
// Top: the project's title, the town and the kind, the photo's number ("2 / 5") and the close
// button. Middle: the photo or the video, whole (never cut, whatever its shape), as large as the
// screen allows. Bottom: the previous and next buttons with a strip of small pictures between
// them, the current one framed in white (the video's with a play sign on it); a click on one shows
// it. The same on phones and desktop: only the margins grow. A project with one photo has no
// bottom row.
// Turning: the buttons, the arrow keys, a click on a small picture, or a swipe over the photo on a
// touch screen (an up-and-down drag still scrolls nothing, since the page behind is locked). It
// stops at the first and the last one. They cross-fade (half a second); with reduced motion they
// just change. The strip scrolls by itself to keep the current one in its middle.
// At either end the button that leads nowhere fades, but stays focusable (aria-disabled, not
// disabled), so the focus never drops out of the dialog and the arrow keys keep working.
// Screen readers: only the photo or video on show is read out (with its alt), and its number is
// announced when it changes. `onClose` is called whenever the dialog closes (the button or Esc).
const ProjectLightbox = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const stripRef = useRef(null);
  const touchStart = useRef(null);
  const [index, setIndex] = useState(0);
  const { media } = project;
  const last = media.length - 1;

  const go = (next) => setIndex(Math.max(0, Math.min(last, next)));

  // Open as a modal as soon as it is shown, and keep the page behind from scrolling. Leaving the
  // page closes it by taking it out, without a "close" event. The page keeps its scrollbar's room
  // (scrollbar-gutter in index.css), which no dialog can cover, so the page's own background turns
  // dark too, or a light strip would show down the right edge where a scrollbar takes room.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = { overflow: root.style.overflow, background: root.style.backgroundColor };
    root.style.overflow = "hidden";
    root.style.backgroundColor = "#26272E";
    return () => {
      root.style.overflow = previous.overflow;
      root.style.backgroundColor = previous.background;
    };
  }, []);

  // Keep the current small picture in the middle of the strip. The strip scrolls by itself, not
  // with scrollIntoView, which could move the page too.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const thumb = strip.children[index];
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2,
      behavior: reducedMotion() ? "auto" : "smooth",
    });
  }, [index]);

  // The arrow keys turn, wherever the focus is. They are heard on the whole document, not just
  // the dialog: when the focus is on the video's button and the visitor turns away from the video,
  // the button is hidden, and the browser drops the focus to the page's body, outside the dialog.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowLeft" ? -1 : 1;
      setIndex((current) => Math.max(0, Math.min(last, current + step)));
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [last]);

  const onTouchStart = (event) => {
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (event) => {
    if (!touchStart.current) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStart.current.x;
    const dy = touch.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) >= SWIPE_MIN && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? index + 1 : index - 1);
  };

  const fade = (shown) =>
    `motion-safe:transition-[opacity,visibility] motion-safe:duration-500 ${shown ? "visible opacity-100" : "invisible opacity-0"}`;

  // The previous and next buttons name what they lead to.
  const stepLabel = (item, photoLabel, videoLabel) => (item?.type === "video" ? videoLabel : photoLabel);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="projekat-naslov"
      onClose={onClose}
      className="m-0 h-dvh max-h-none w-full max-w-none bg-[#26272E] p-0 text-white backdrop:bg-[#26272E]"
    >
      <div className="flex h-full flex-col">
        <header className="flex items-center gap-4 px-4 py-3 sm:px-8 sm:py-4 lg:px-16">
          <div className="min-w-0 flex-1">
            <h2 id="projekat-naslov" className="font-fraunces text-[20px] leading-tight sm:text-[24px]">
              {project.title}
            </h2>
            <p className="mt-1 font-ledger text-[14px] text-white/70">
              {project.place}
              <span aria-hidden="true"> · </span>
              <span className="sr-only">, </span>
              {project.category}
            </p>
          </div>
          {media.length > 1 && (
            <p aria-live="polite" className="font-ledger text-[14px] tabular-nums text-white/70">
              <span aria-hidden="true">
                {index + 1} / {media.length}
              </span>
              <span className="sr-only">{itemLabel(media[index], index, media.length)}</span>
            </p>
          )}
          <button
            type="button"
            onClick={() => dialogRef.current.close()}
            aria-label="Zatvori"
            className={`${roundButton} -mr-1`}
          >
            <Icon name="close" className="h-6 w-6" />
          </button>
        </header>

        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative min-h-0 flex-1 touch-pan-y"
          aria-label={`${project.title}: ${describeMedia(media)}`}
          role="group"
        >
          {media.map((item, i) =>
            item.type === "video" ? (
              <LightboxVideo key={item.src} item={item} active={i === index} className={fade(i === index)} />
            ) : (
              <img
                key={item.src}
                src={item.src}
                srcSet={item.srcSet}
                sizes="100vw"
                alt={item.alt}
                aria-hidden={i === index ? undefined : "true"}
                width={item.width}
                height={item.height}
                className={`absolute inset-0 h-full w-full object-contain sm:px-8 lg:px-16 ${fade(i === index)}`}
              />
            ),
          )}
        </div>

        {media.length > 1 && (
          <div className="flex items-center justify-center gap-3 px-4 py-3 sm:gap-4 sm:px-8 sm:py-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-disabled={index === 0}
              aria-label={stepLabel(media[index - 1], "Prethodna fotografija", "Prethodni video")}
              className={roundButton}
            >
              <Icon name="arrowLeft" className="h-5 w-5" />
            </button>
            <ul ref={stripRef} className="relative flex min-w-0 gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
              {media.map((item, i) => (
                <li key={item.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={itemLabel(item, i, media.length)}
                    aria-current={i === index ? "true" : undefined}
                    className={`relative block h-12 w-12 overflow-hidden rounded transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-14 sm:w-14 ${i === index ? "opacity-100 ring-2 ring-white" : "opacity-50 hover:opacity-100"}`}
                  >
                    <img src={item.thumb} alt="" width={item.width} height={item.height} className="h-full w-full object-cover" />
                    {item.type === "video" && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#26272E]/35">
                        <Icon name="play" className="ml-0.5 h-5 w-5 text-white" />
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-disabled={index === last}
              aria-label={stepLabel(media[index + 1], "Sledeća fotografija", "Sledeći video")}
              className={roundButton}
            >
              <Icon name="arrowRight" className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
};

ProjectLightbox.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    place: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    media: PropTypes.arrayOf(
      PropTypes.shape({
        type: PropTypes.oneOf(["photo", "video"]).isRequired,
        src: PropTypes.string.isRequired,
        srcSet: PropTypes.string,
        poster: PropTypes.string,
        thumb: PropTypes.string.isRequired,
        alt: PropTypes.string.isRequired,
        width: PropTypes.number.isRequired,
        height: PropTypes.number.isRequired,
      }),
    ).isRequired,
  }).isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ProjectLightbox;
