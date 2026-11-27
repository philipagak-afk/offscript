
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./components/Preloader";
import Hero from "./sections/Hero";
import CustomCursor from "./components/CustomCursor";
import Manifesto from "./sections/Manifesto";
import Playground from "./sections/Playground";
import Gallery from "./sections/Gallery";
import Contact from "./sections/Contact";
import SmoothScroll from "./components/SmoothScroll";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      <SmoothScroll />

      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {!loading && (
  <>
    <Hero />
    <Manifesto />
    <Playground />
    <Gallery />
    <Contact />
    </>
      )}
      </>
  );
}

export default App;
