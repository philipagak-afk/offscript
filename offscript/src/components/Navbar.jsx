
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home", number: "01" },
  { name: "Manifesto", href: "#manifesto", number: "02" },
  { name: "Playground", href: "#playground", number: "03" },
  { name: "Gallery", href: "#gallery", number: "04" },
  { name: "Contact", href: "#contact", number: "05" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Navigation bar */}
      <nav className="fixed top-0 left-0 w-full z-[1000] px-5 sm:px-6 md:px-12 py-5 md:py-6 flex justify-between items-center text-[#F3F0E8] mix-blend-difference">

        <a
          href="#home"
          onClick={closeMenu}
          className="text-lg sm:text-xl font-black tracking-tighter"
        >
          OFFSCRIPT<span className="text-[#D7FF35]">®</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs uppercase tracking-widest border border-white/30 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 hover:bg-[#D7FF35] hover:text-black transition-all"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="offscript-navigation"
        >
          {menuOpen ? "Close" : "Menu"}
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      {/* Fullscreen navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="offscript-navigation"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[999] bg-[#D7FF35] text-[#101010] flex flex-col justify-center px-5 sm:px-8 md:px-20 py-24 overflow-y-auto"
          >
            {/* Top information */}
            <div className="absolute top-24 sm:top-28 left-5 right-5 sm:left-8 sm:right-8 md:left-20 md:right-20 flex justify-between gap-4 text-[9px] sm:text-xs uppercase tracking-widest">
              <span>OFFSCRIPT® — Navigation</span>
              <span className="text-right">Explore the unknown</span>
            </div>

            {/* Navigation links */}
            <div className="flex flex-col gap-1 sm:gap-2 my-auto">
              {links.map((link, index) => (
                <motion.a
                  key={link.number}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 + 0.2 }}
                  className="group flex items-center justify-between border-b border-black/20 py-3 sm:py-4"
                >
                  <div className="flex items-center gap-3 sm:gap-6">
                    <span className="text-[10px] sm:text-xs opacity-40">
                      {link.number}
                    </span>

                    <span className="text-[clamp(2rem,8vw,5rem)] font-black tracking-tighter uppercase group-hover:translate-x-2 sm:group-hover:translate-x-4 transition-transform duration-300">
                      {link.name}
                    </span>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="opacity-40 sm:opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </motion.a>
              ))}
            </div>

            {/* Bottom information */}
            <div className="absolute bottom-8 left-5 right-5 sm:left-8 sm:right-8 md:left-20 md:right-20 flex justify-between gap-4 text-[9px] sm:text-xs uppercase tracking-widest">
              <span>Beyond the ordinary.</span>
              <span>© 2026 OFFSCRIPT</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;
