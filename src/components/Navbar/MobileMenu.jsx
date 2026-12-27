import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router";
import Logo from "../../assets/bottega-logo-header.png";
import { contact, locations } from "../../data/contact";
import Icon from "../Icon/Icon";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]";

// The header's menu on phones and tablets (below 1024px), opened by its "Meni" button: the whole
// screen in the header's off-white (#F9F7F2), in a native <dialog> (it keeps the focus inside, Esc
// closes it and the page behind can't be used). It has the header's own top row, with "Zatvori"
// where "Meni" was (the focus starts on it), so the header seems to stay while the menu opens
// under it.
// Below: the links, large (Fraunces), numbered like the process steps, each on its own line between
// thin green rules, with an arrow on the right; the current one is brown. Then the filled quote
// button, and at the bottom the contacts (phone, email, Instagram) and the places Bottega works in.
// A link or the button closes the menu on the way. The links fade in and rise one after another;
// with reduced motion they are simply there. Widening the window to desktop closes it, since the
// header then shows the links itself.
// Contrast on #F9F7F2: the text 14.6:1, the brown 9.0:1, the places (75%) 6.3:1, white on the
// brown button 9.7:1.
const MobileMenu = ({ open, onClose, items, onRequestQuote }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);

  // Follow the `open` prop with the native dialog.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // The dialog closes itself on Esc too: tell the header.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, [onClose]);

  // While it is open: keep the page behind from scrolling, and give the page the menu's colour,
  // or a white strip would show down the right edge where a scrollbar keeps its room
  // (scrollbar-gutter in index.css, which no dialog can cover). Close it if the window becomes
  // desktop-wide.
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previous = { overflow: root.style.overflow, background: root.style.backgroundColor };
    root.style.overflow = "hidden";
    root.style.backgroundColor = "#F9F7F2";
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onWiden = (event) => event.matches && onClose();
    desktop.addEventListener("change", onWiden);
    return () => {
      root.style.overflow = previous.overflow;
      root.style.backgroundColor = previous.background;
      desktop.removeEventListener("change", onWiden);
    };
  }, [open, onClose]);

  const requestQuote = () => {
    onClose();
    onRequestQuote();
  };

  return (
    <dialog
      ref={dialogRef}
      id="glavni-meni"
      aria-label="Meni"
      className="m-0 h-dvh max-h-none w-full max-w-none bg-[#F9F7F2] p-0 font-ledger text-[#26272E] backdrop:bg-[#F9F7F2]"
    >
      <div className="flex min-h-full flex-col">
        <div className="page-container flex h-16 shrink-0 items-center justify-between gap-6">
          <Link to="/" onClick={onClose} className={`rounded-sm ${focusRing}`}>
            <img src={Logo} alt="Bottega Furniture" width={553} height={160} className="h-9 w-auto" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className={`-mr-2.5 inline-flex h-11 items-center gap-2 rounded-full pl-3 pr-2.5 text-[13px] uppercase tracking-[0.14em] transition-colors hover:bg-[#5E3D25]/10 ${focusRing}`}
          >
            Zatvori
            <Icon name="close" className="h-6 w-6" />
          </button>
        </div>

        <div className="page-container flex flex-1 flex-col pb-8 pt-6 sm:pt-10">
          <nav aria-label="Glavni meni">
            <ul className="border-t border-[#BDC1AF]">
              {items.map(({ label, to, current }, index) => (
                <li
                  key={label}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="border-b border-[#BDC1AF] motion-safe:animate-[fade-up_0.5s_ease-out_both]"
                >
                  <Link
                    to={to}
                    onClick={onClose}
                    aria-current={current}
                    className={`group flex items-center gap-4 rounded-sm py-4 sm:py-5 ${focusRing}`}
                  >
                    <span className="w-7 text-[13px] tabular-nums text-[#5E3D25]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-fraunces text-[28px] leading-tight sm:text-[34px] ${current ? "text-[#5E3D25]" : ""}`}
                    >
                      {label}
                    </span>
                    <Icon
                      name="arrowRight"
                      className="ml-auto h-5 w-5 text-[#5E3D25] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={requestQuote}
            className={`mt-8 inline-flex h-[58px] w-full items-center justify-center rounded-full bg-[#5E3D25] px-8 text-[15px] font-bold text-white transition-colors hover:bg-[#4A2F1C] sm:w-auto sm:self-start ${focusRing}`}
          >
            Zatražite ponudu
          </button>

          <div className="mt-auto pt-10">
            <ul className="flex flex-col gap-3 text-[15px]">
              <li>
                <a href={contact.phone.href} className="inline-flex items-center gap-3 hover:text-[#5E3D25]">
                  <Icon name="phone" />
                  {contact.phone.label}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 hover:text-[#5E3D25]">
                  <Icon name="mail" />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-[#5E3D25]"
                >
                  <Icon name="instagram" />
                  {contact.instagram.label}
                  <span className="sr-only">(Instagram, otvara se u novom prozoru)</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 text-[13px] uppercase tracking-[0.15em] text-[#26272E]/75">{locations.join(" · ")}</p>
          </div>
        </div>
      </div>
    </dialog>
  );
};

MobileMenu.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired,
      current: PropTypes.string,
    }),
  ).isRequired,
  onRequestQuote: PropTypes.func.isRequired,
};

export default MobileMenu;
