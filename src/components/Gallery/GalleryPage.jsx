import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate, useOutletContext, useParams } from "react-router";
import Navbar from "../Navbar/Navbar";
import HomepageQuote from "../Homepage/HomepageQuote";
import ProjectCard from "./ProjectCard";
import ProjectLightbox from "./ProjectLightbox";
import { projects } from "../../data/projects";
import { products } from "../../data/products";
import plural from "../../utils/plural";

// The filter's kinds: the product titles, in the products section's order, that have at least
// one project.
const categories = products
  .map(({ title }) => title)
  .filter((title) => projects.some((project) => project.category === title));

// The gallery page (/radovi): all of Bottega's finished projects, one card each (ProjectCard). A
// project's photos open over the page (ProjectLightbox) at /radovi/<slug>, so each project has its
// own address that can be sent to someone; closing it goes back to where the visitor was (the
// gallery, or the home page's "Naši radovi" if it was opened from there).
// Top: the navbar, the heading and a sentence. Then a row of buttons to show one kind of furniture
// only ("Sve" and the product titles that have projects, each with its count); the chosen one is
// filled brown (white on #5E3D25, 9.7:1). On phones the row scrolls sideways instead of wrapping.
// Then the cards: two side by side on phones (the covers are portrait, so two still read well),
// three on laptops, four from 1280px. After them, the green quote band of the home page, since a
// visitor who has looked through the work is the one most likely to ask for a quote.
// On a warm paper background (#F5F1EA), so the navbar's paler band and its shadow stand out;
// text #26272E, the sentence at 80% (7.1:1).
// The cards fade in and rise, one shortly after another, when the page opens and each time the
// filter changes (so the change can be seen); with reduced motion they are simply there. The
// number of projects shown is announced to screen readers when the filter changes.
const GalleryPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { openQuote } = useOutletContext();
  const [category, setCategory] = useState(null);
  const shown = category ? projects.filter((project) => project.category === category) : projects;
  const open = slug ? projects.find((project) => project.slug === slug) : undefined;

  useEffect(() => {
    const previous = document.title;
    document.title = "Naši radovi | Bottega";
    return () => {
      document.title = previous;
    };
  }, []);

  // An address with a project that doesn't exist (any more) shows the gallery.
  useEffect(() => {
    if (slug && !open) navigate("/radovi", { replace: true });
  }, [slug, open, navigate]);

  // Opened from a card on this site: go back, to the card it was opened from. Opened from a link
  // from elsewhere: show the gallery behind it.
  const fromSite = Boolean(location.state?.fromSite);
  const close = useCallback(() => {
    if (fromSite) navigate(-1);
    else navigate("/radovi", { preventScrollReset: true });
  }, [fromSite, navigate]);

  const chips = [
    { value: null, label: "Sve", count: projects.length },
    ...categories.map((title) => ({
      value: title,
      label: title,
      count: projects.filter((project) => project.category === title).length,
    })),
  ];

  return (
    <>
      <Navbar />
      <main className="bg-paper font-ledger text-[#26272E]">
        <div className="page-container pb-16 pt-12 lg:pb-24 lg:pt-20">
          <h1 className="font-fraunces text-[34px] leading-tight sm:text-[40px] lg:text-[48px] xl:text-[56px]">
            Naši radovi
          </h1>
          <p className="mt-4 max-w-[36em] text-pretty text-[16px] leading-relaxed text-[#26272E]/80 xl:text-[17px]">
            Kuhinje, plakari, sobe i predsoblja koje smo izradili po meri i ugradili. Otvorite projekat da vidite sve
            njegove fotografije.
          </p>

          <div
            role="group"
            aria-label="Vrsta nameštaja"
            className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 lg:mt-10"
          >
            {chips.map(({ value, label, count }) => {
              const pressed = value === category;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => setCategory(value)}
                  aria-pressed={pressed}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[15px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5E3D25] ${pressed ? "border-[#5E3D25] bg-[#5E3D25] text-white" : "border-[#BDC1AF] hover:border-[#5E3D25] hover:text-[#5E3D25]"}`}
                >
                  {label}
                  <span className={`text-[13px] tabular-nums ${pressed ? "text-white/75" : "text-[#26272E]/75"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="sr-only">
            {shown.length} {plural(shown.length, "projekat", "projekta", "projekata")}
          </p>

          <ul
            key={category ?? "sve"}
            className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:mt-10 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12 xl:grid-cols-4"
          >
            {shown.map((project, index) => (
              <li
                key={project.slug}
                style={{ animationDelay: `${Math.min(index, 7) * 60}ms` }}
                className="motion-safe:animate-[fade-up_0.6s_ease-out_both]"
              >
                <ProjectCard
                  project={project}
                  heading="h2"
                  preventScrollReset
                  sizes="(min-width: 1440px) 320px, (min-width: 1280px) 22vw, (min-width: 1024px) 30vw, 50vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </main>
      <HomepageQuote onRequestQuote={openQuote} />
      {open && <ProjectLightbox key={open.slug} project={open} onClose={close} />}
    </>
  );
};

export default GalleryPage;
