import PropTypes from "prop-types";

// Simple line icons (24×24, 1.5 stroke), drawn here so no icon library is needed. The footer's
// contact details and the hero's contact line use the first three; "turn" (an arrow going round
// clockwise) is on the product cards that turn over, mirrored for turning back; "close" (an X)
// closes the product card that opens in the middle of the screen.
const icons = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  phone: (
    <path d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" stroke="none" />
    </>
  ),
  turn: (
    <>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3L19.5 8" />
      <path d="M19.5 4.5V8H16" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

// 20px in the brown accent, unless `className` sets another size and colour.
const Icon = ({ name, className = "h-5 w-5 text-[#5E3D25]" }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`shrink-0 ${className}`}
  >
    {icons[name]}
  </svg>
);

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(icons)).isRequired,
  className: PropTypes.string,
};

export default Icon;
