import { useOutletContext } from "react-router";
import HomepageMain from "./HomepageMain";
import HomepageBackgroundVideo from "./HomepageBackgroundVideo";
import HomepageStatement from "./HomepageStatement";
import HomepageWhyCustom from "./HomepageWhyCustom";
import HomepageProducts from "./HomepageProducts";
import HomepageWhyBottega from "./HomepageWhyBottega";
import HomepageProcess from "./HomepageProcess";
import HomepageWorks from "./HomepageWorks";
import HomepageQuote from "./HomepageQuote";
// Hidden for now ("Segmentne izrade").
// import AboutPageThirdSection from "../About/AboutPageThirdSection";

// The home page (/): every section, top to bottom. The header, the footer and the quote
// questionnaire are shared with the other pages, in App.
const Homepage = () => {
  const { openQuote, openQuoteFor } = useOutletContext();

  return (
    <>
      {/* Text is darker than headlinesColor to keep 4.5:1 contrast on the hero's green.
          Together with the header above it (64px, 80px on desktop) the hero fills 85% of the
          window. On desktop that is at most 60% as tall as the window is wide: the 3D wardrobe
          grows with the hero's height, so on tall, narrow windows it would be cut off on the right.
          It is also clipped sideways, because the wardrobe's box sticks out past the right edge. */}
      <div className="relative isolate flex min-h-[calc(85svh-4rem)] flex-col overflow-x-clip text-[#26272E] lg:min-h-[calc(min(85svh,60vw)-5rem)]">
        <HomepageMain onRequestQuote={openQuote} />
        <HomepageBackgroundVideo />
      </div>
      <HomepageStatement />
      <HomepageWhyCustom />
      <HomepageProducts onRequestQuote={openQuoteFor} />
      <HomepageWhyBottega />
      {/* Hidden for now ("Segmentne izrade").
      <AboutPageThirdSection />
      */}
      <HomepageProcess />
      <HomepageWorks />
      <HomepageQuote onRequestQuote={openQuote} />
    </>
  );
};

export default Homepage;
