import { useCallback, useMemo, useState } from "react";
import { Outlet, ScrollRestoration } from "react-router";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import QuoteDialog from "./components/Quote/QuoteDialog";

// What every page shares: the header (it sticks to the top of the window, so it sits here, beside
// the page rather than inside it), the page itself (the home page or the gallery, from the router
// in main.jsx), the footer and the quote questionnaire.
// ScrollRestoration: a new page starts at its top (or at the #section in its address), and going
// back returns to where the visitor was. It remembers places by each history entry's key, but the
// first page opened in a tab and every plain #section link (not the router's) all share the key
// "default", so those are told apart by their address instead; otherwise opening /radovi could
// put it where the home page was left, or a #proizvodi link could jump somewhere else.
const scrollKey = (location) => (location.key === "default" ? location.pathname + location.hash : location.key);

const App = () => {
  // The quote questionnaire lives here, once, so any button on any page can open it.
  const [quoteOpen, setQuoteOpen] = useState(false);
  // The product whose card asked for a quote, ticked when the questionnaire opens.
  const [quoteProduct, setQuoteProduct] = useState(null);
  const openQuote = useCallback(() => setQuoteOpen(true), []);
  const openQuoteFor = useCallback((product) => {
    setQuoteProduct(product);
    setQuoteOpen(true);
  }, []);
  const closeQuote = useCallback(() => {
    setQuoteOpen(false);
    setQuoteProduct(null);
  }, []);
  const pageContext = useMemo(() => ({ openQuote, openQuoteFor }), [openQuote, openQuoteFor]);

  return (
    <div>
      <ScrollRestoration getKey={scrollKey} />
      <Navbar onRequestQuote={openQuote} />
      <Outlet context={pageContext} />
      <Footer />
      <QuoteDialog open={quoteOpen} onClose={closeQuote} product={quoteProduct} />
    </div>
  );
};
export default App;
