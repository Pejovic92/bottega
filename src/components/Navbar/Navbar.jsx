// The Bottega wordmark, cut out of the white-on-black bottega-logo-dark.jpeg as a transparent PNG
// in the header's text color (#26272E), at 3x its desktop size.
import { useCallback, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { Link, useLocation } from "react-router";
import Logo from "../../assets/bottega-logo-header.png";
import { contact } from "../../data/contact";
import Icon from "../Icon/Icon";
import MobileMenu from "./MobileMenu";

// The header's links, in the order of the home page. `section` is the id of the part of the home
// page a link leads to, so the link can be marked while that part is on screen. "Radovi" leads to
// the gallery page (on the home page it is marked while the "Naši radovi" teaser is on screen);
// "Kontakt" leads to the footer's contact block, on whichever page the visitor is.
const links = [
  { label: "Proizvodi", to: "/#proizvodi", section: "proizvodi" },
  { label: "O nama", to: "/#zasto-bottega", section: "zasto-bottega" },
  { label: "Kako radimo", to: "/#kako-radimo", section: "kako-radimo" },
  { label: "Radovi", to: "/radovi", section: "radovi" },
  { label: "Kontakt", hash: "#kontakt" },
];

const sectionIds = links.map(({ section }) => section).filter(Boolean);

// The page has to move this far (px) in one direction before the header hides or comes back, so
// small jitters (a trackpad's bounce, a phone's address bar) don't make it flicker.
const SCROLL_STEP = 8;
// Within this distance from the top of the page the header always shows.
const ALWAYS_SHOWN = 80;

// Whether the header should be out of the way: yes while the page scrolls down, no as soon as it
// scrolls back up, and never near the top.
const useHiddenWhileScrollingDown = () => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y <= ALWAYS_SHOWN) {
        setHidden(false);
        last = y;
        return;
      }
      if (Math.abs(y - last) < SCROLL_STEP) return;
      setHidden(y > last);
      last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return [hidden, setHidden];
};

// Which of the linked parts of the home page is on screen: the one crossing a line 40% down the
// window, or none (between them, or on another page).
const useSectionOnScreen = (watching) => {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    if (!watching) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          setCurrent((shown) => (isIntersecting ? target.id : shown === target.id ? null : shown));
        });
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => {
      observer.disconnect();
      setCurrent(null);
    };
  }, [watching]);

  return current;
};

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E3D25]";

// The site's header, on every page (rendered in App, above the page): an off-white band (#F9F7F2,
// paler than the paper token, like the footer) with a soft shadow that lifts it off the hero's
// green. It sticks to the top of the window: scrolling down slides it away, so it doesn't take
// room from the page; the slightest scroll back up brings it back. Near the top of the page it
// always shows, and it comes back when the focus lands in it (a keyboard visitor tabbing to it).
// With reduced motion it appears and disappears without sliding.
// Desktop (from 1024px), 80px tall: the logo on the left, the links in the middle (exactly centred
// from 1280px; on narrower laptops there is only room to space the three parts evenly) and an
// outline button, "Zatražite ponudu", on the right. The button is outlined so it doesn't compete with the
// hero's filled main button right below it; it fills brown on hover. The links are small
// letter-spaced capitals (Ledger), like the footer's column titles. On hover a brown line draws
// itself under a link from the left; the link of the part of the home page on screen (or "Radovi"
// on the gallery page) stays brown, with the line drawn.
// Phones and tablets, 64px tall: the logo, a round phone button (calls Bottega straight away) and
// "Meni", which opens the links, the quote button and the contacts over the whole screen
// (MobileMenu).
// Contrast on #F9F7F2: the text 14.6:1, the brown 9.0:1.
const Navbar = ({ onRequestQuote }) => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useHiddenWhileScrollingDown();
  const [menuOpen, setMenuOpen] = useState(false);
  const onHome = pathname === "/";
  const sectionOnScreen = useSectionOnScreen(onHome);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Each link's address, and whether it is the current one (aria-current: "page" for the gallery
  // page, "true" for the part of the home page on screen).
  const items = links.map(({ label, to, hash, section }) => {
    let current;
    if (section === "radovi" && pathname.startsWith("/radovi")) current = "page";
    else if (onHome && section && section === sectionOnScreen) current = "true";
    return { label, to: to ?? { pathname, hash }, current };
  });

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={`sticky top-0 z-40 bg-[#F9F7F2] font-ledger text-[#26272E] shadow-[0_2px_12px_rgba(38,39,46,0.15)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out ${hidden && !menuOpen ? "-translate-y-[calc(100%+16px)]" : ""}`}
      >
        <div className="page-container flex h-16 items-center justify-between gap-6 lg:h-20 xl:grid xl:grid-cols-[1fr_auto_1fr]">
          <Link to="/" className={`justify-self-start rounded-sm ${focusRing}`}>
            <img src={Logo} alt="Bottega Furniture" width={553} height={160} className="h-9 w-auto xl:h-11" />
          </Link>

          <nav aria-label="Glavni meni" className="hidden lg:block">
            <ul className="flex items-center gap-x-5 xl:gap-x-10">
              {items.map(({ label, to, current }) => (
                <li key={label}>
                  <Link
                    to={to}
                    aria-current={current}
                    className={`relative block rounded-sm py-2 text-[13px] uppercase tracking-[0.1em] transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:bg-[#5E3D25] motion-safe:after:transition-transform motion-safe:after:duration-300 hover:text-[#5E3D25] hover:after:scale-x-100 xl:text-[14px] xl:tracking-[0.14em] ${current ? "text-[#5E3D25] after:scale-x-100" : "after:scale-x-0"} ${focusRing}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 justify-self-end">
            <button
              type="button"
              onClick={onRequestQuote}
              className={`hidden h-11 items-center whitespace-nowrap rounded-full border border-[#5E3D25] px-5 text-[13px] font-bold text-[#5E3D25] transition-colors hover:bg-[#5E3D25] hover:text-white lg:inline-flex xl:px-6 xl:text-[14px] ${focusRing}`}
            >
              Zatražite ponudu
            </button>

            <a
              href={contact.phone.href}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[#5E3D25]/10 lg:hidden ${focusRing}`}
            >
              <Icon name="phone" />
              <span className="sr-only">Pozovite nas: {contact.phone.label}</span>
            </a>
            {/* The negative margin lines the icon up with the page's right margin. */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="glavni-meni"
              className={`-mr-2.5 inline-flex h-11 items-center gap-2 rounded-full pl-3 pr-2.5 text-[13px] uppercase tracking-[0.14em] transition-colors hover:bg-[#5E3D25]/10 lg:hidden ${focusRing}`}
            >
              Meni
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="h-6 w-6"
              >
                <path d="M4 9h16M4 15h16" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} items={items} onRequestQuote={onRequestQuote} />
    </>
  );
};

Navbar.propTypes = {
  onRequestQuote: PropTypes.func.isRequired,
};

export default Navbar;
