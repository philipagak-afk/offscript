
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
      <nav className="fixed top-0 left-0 w-full z-[1000] px-6 md:px-12 py-6 flex justify-between items-center text-[#F3F0E8] mix-blend-difference">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-xl font-black tracking-tighter"
        >
          OFFSCRIPT<span className="text-[#D7FF35]">®</span>
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-3 text-xs uppercase tracking-widest border border-white/30 rounded-full px-5 py-3 hover:bg-[#D7FF35] hover:text-black transition-all"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
          {menuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[999] bg-[#D7FF35] text-[#101010] flex flex-col justify-center px-8 md:px-20"
          >
            <div className="absolute top-8 left-8 right-8 flex justify-between text-xs uppercase tracking-widest">
              <span>OFFSCRIPT® — Navigation</span>
              <span>Explore the unknown</span>
            </div>

            <div className="flex flex-col gap-2">
              {links.map((link, index) => (
                <motion.a
                  key={link.number}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, x: -60 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 + 0.2 }}
                  className="group flex items-center justify-between border-b border-black/20 py-3"
                >
                  <div className="flex items-center gap-6">
                    <span className="text-xs opacity-40">
                      {link.number}
                    </span>

                    <span className="text-5xl md:text-7xl font-black tracking-tighter uppercase group-hover:translate-x-4 transition-transform duration-300">
                      {link.name}
                    </span>
                  </div>

                  <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.a>
              ))}
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between text-xs uppercase tracking-widest">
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
