
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./components/Preloader";
import Hero from "./sections/Hero";
import CustomCursor from "./components/CustomCursor";
import Manifesto from "./sections/Manifesto";
import Playground from "./sections/Playground";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <CustomCursor />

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
    </>
      )}
      </>
  );
}

export default App;
