// Bottega's contact details, used by the footer, the hero's contact line and the quote form. The
// quote form's Web3Forms key is registered to the same email. The phone is shown the local way,
// without +381, but the link keeps the country code so it also works from a foreign phone. The
// Instagram handle is shown with an @ in the footer and without one in the hero, next to the
// Instagram icon.
const instagramHandle = "bottega__furniture";

export const contact = {
  email: "bottega.furniture@gmail.com",
  phone: { label: "064 9630571", href: "tel:+381649630571" },
  instagram: {
    handle: instagramHandle,
    label: `@${instagramHandle}`,
    href: `https://www.instagram.com/${instagramHandle}/`,
  },
};

// Where Bottega works.
export const locations = ["Beograd", "Zlatibor", "Užice"];
