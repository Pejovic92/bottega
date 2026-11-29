import { contact } from "../../data/contact";
import Icon from "../Icon/Icon";

// The contacts, in the footer's order. Instagram opens in a new tab, which screen readers are told,
// as in the footer.
const contacts = [
  { icon: "mail", label: contact.email, href: `mailto:${contact.email}` },
  { icon: "phone", label: contact.phone.label, href: contact.phone.href },
  {
    icon: "instagram",
    label: contact.instagram.handle,
    href: contact.instagram.href,
    newTab: true,
    note: "Instagram, otvara se u novom prozoru",
  },
];

// The line stops while the mouse is over it, so a contact can be clicked. With keyboard focus it
// stands still, in full, so the focus ring shows; it starts over when focus leaves.
const pauseClasses = "group-hover:[animation-play-state:paused] group-has-[:focus-visible]:animate-none";

// Bottega's email, phone and Instagram on one line right above the hero heading, gliding left to
// right: it comes into view at the heading's left edge, travels past its last letter, out of
// sight, and comes back in on the left, over and over. Its box is exactly as wide as the heading
// (HomepageMain puts the two in one block), on phones and desktop alike, and the line fades in and
// out over the box's edges. Each contact is a link: email, call, Instagram (in a new tab).
// Between the contacts stand thin upright lines in the brown at 45%, with 14px either side, much
// more than the 8px between an icon and its text, so each icon clearly goes with its own text.
// The line is longer than the box on phones, tablets and small desktops, so there it is never
// seen whole; each contact on its own fits.
// A pass takes 18s, about 60px a second on desktop and a little slower on phones. The first one
// starts at 1.5s, as the heading's last word settles, so the line comes in after the heading.
// Standing still (reduced motion, or keyboard focus), the contacts wrap onto as many rows as the
// box needs: centred like the rest of the hero text on phones and tablets, on the left on desktop.
// The upright lines are left out then, as a row would otherwise start with one; space sets the
// contacts apart instead.
// Text: #26272E at 80% on the hero's green, 5.2:1, brown on hover (5.3:1); the icons in brown.
const HomepageTicker = () => (
  // contain:inline-size: the line's length doesn't count toward the width of the block around the
  // box, so the box takes the heading's width. overflow-clip rather than hidden, because focusing
  // a link mustn't scroll the box.
  <div className="group overflow-clip [contain:inline-size] has-[:focus-visible]:overflow-visible motion-safe:[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] has-[:focus-visible]:[mask-image:none]">
    {/* Moves across by the box's width, while the list inside moves by its own width. The two
        must keep the same duration and delay, or the line drifts. */}
    <div className={`motion-safe:animate-[ticker-box_18s_linear_1.5s_infinite_both] ${pauseClasses}`}>
      <ul
        className={`flex flex-wrap justify-center gap-x-6 font-ledger text-[13px] motion-safe:w-max motion-safe:flex-nowrap motion-safe:gap-x-0 motion-safe:animate-[ticker-line_18s_linear_1.5s_infinite_both] group-has-[:focus-visible]:w-auto group-has-[:focus-visible]:flex-wrap group-has-[:focus-visible]:gap-x-6 sm:text-[14px] lg:justify-start ${pauseClasses}`}
      >
        {contacts.map(({ icon, label, href, newTab, note }, index) => (
          <li key={icon} className="flex items-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className="mx-3.5 h-3.5 w-px bg-[#5E3D25]/45 motion-reduce:hidden group-has-[:focus-visible]:hidden"
              />
            )}
            <a
              href={href}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm py-1 text-[#26272E]/80 underline-offset-4 transition-colors hover:text-[#5E3D25] hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25]"
            >
              <Icon name={icon} className="h-4 w-4 text-[#5E3D25]" />
              {label}
              {note && <span className="sr-only">({note})</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default HomepageTicker;
