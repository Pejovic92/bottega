import { useEffect, useState } from "react";

// Whether the element in `ref` is on screen; the homepage animations use it to play when their
// element scrolls into view.
// - initial: the value before the first check. true plays an animation right away on load, false
//   waits until the element is actually seen.
// - once: stay true after the first time, so the animation plays only once.
// - rootMargin: shrinks the screen area that counts, e.g. "0px 0px -15% 0px" waits until the
//   element is 15% of the screen height above the bottom edge.
// - replay: play again each time the element comes back, but count it as gone only once it is
//   completely off the screen, not as soon as it leaves the rootMargin area, so it never vanishes
//   (to get ready for the next time) while part of it can still be seen.
const useInView = (ref, { initial = true, once = false, rootMargin = "0px", replay = false } = {}) => {
  const [inView, setInView] = useState(initial);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (replay && !entry.isIntersecting) return;
        setInView(entry.isIntersecting);
        if (once && entry.isIntersecting) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(ref.current);
    if (!replay) return () => observer.disconnect();

    const gone = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) setInView(false);
    });
    gone.observe(ref.current);
    return () => {
      observer.disconnect();
      gone.disconnect();
    };
  }, [ref, once, rootMargin, replay]);

  return inView;
};

export default useInView;
