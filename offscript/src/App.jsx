
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Preloader from "./components/Preloader";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <Preloader
            key="preloader"
            onComplete={() => setLoading(false)}
          />
        )}
      </AnimatePresence>

      {!loading && (
        <main className="min-h-screen bg-[#101010] text-[#F3F0E8] flex items-center justify-center">
          <h1 className="text-5xl font-black">
            WELCOME TO OFFSCRIPT<span className="text-[#D7FF35]">.</span>
          </h1>
        </main>
      )}
    </>
  );
}

export default App;
