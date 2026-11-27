
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import MagneticButton from "../components/MagneticButton";

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#101010] text-[#F3F0E8] overflow-hidden">

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/[0.04]" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white/[0.05]" />

        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-8">

        <motion.a
          href="#home"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-black tracking-tighter"
        >
          OFFSCRIPT<span className="text-[#D7FF35]">®</span>
        </motion.a>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="hidden md:flex items-center gap-10 text-xs uppercase tracking-[0.2em] text-white/50"
        >
          <a href="#manifesto" className="hover:text-[#D7FF35] transition-colors">Manifesto</a>
          <a href="#playground" className="hover:text-[#D7FF35] transition-colors">Playground</a>
          <a href="#gallery" className="hover:text-[#D7FF35] transition-colors">Gallery</a>
        </motion.div>

       
<MagneticButton>
  <motion.button
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.3 }}
    className="flex items-center gap-3 text-xs uppercase tracking-widest border border-white/20 rounded-full px-5 py-3 hover:bg-[#D7FF35] hover:text-black hover:border-[#D7FF35] transition-all duration-300"
  >
    Explore <ArrowUpRight size={15} />
  </motion.button>
</MagneticButton>


      </nav>

      {/* Hero content */}
      <div id="home" className="relative z-10 min-h-[75vh] flex flex-col justify-center px-6 md:px-12 py-12">

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-[#D7FF35] text-xs md:text-sm tracking-[0.35em] uppercase mb-8"
        >
          Independent creative universe — 001
        </motion.p>

        <div className="relative">

          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[17vw] md:text-[15vw] leading-[0.78] font-black tracking-[-0.09em] uppercase"
          >
            THINK
          </motion.h1>

          <div className="flex items-center gap-4 md:gap-8">

            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.9, duration: 0.8, type: "spring" }}
              className="hidden sm:flex w-[12vw] h-[12vw] max-w-[130px] max-h-[130px] bg-[#D7FF35] rounded-full items-center justify-center text-black shrink-0"
            >
              <ArrowUpRight size={48} strokeWidth={1.5} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[17vw] md:text-[15vw] leading-[0.85] font-black tracking-[-0.09em] uppercase text-[#D7FF35]"
            >
              DIFFERENT.
            </motion.h1>

          </div>

          {/* Floating element */}
          <motion.div
            animate={{
              y: [0, -20, 0],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-[8%] top-[-12%] w-12 h-12 md:w-20 md:h-20 border border-[#D7FF35] rounded-full"
          >
            <div className="absolute inset-2 bg-[#D7FF35] rounded-full opacity-20 blur-md" />
          </motion.div>

        </div>

        {/* Bottom content */}
        <div className="mt-16 md:mt-20 flex flex-col md:flex-row md:items-end justify-between gap-10">

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="max-w-md text-white/50 text-sm md:text-base leading-relaxed"
          >
            We don't follow the rules of digital experiences.
            We bend them, break them and create something
            completely unexpected.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
              <ArrowDown size={18} className="text-[#D7FF35]" />
            </div>

            <span className="text-xs tracking-[0.25em] uppercase text-white/40">
              Scroll to explore
            </span>
          </motion.div>

        </div>

      </div>

      {/* Footer information */}
      <div className="relative z-10 border-t border-white/10 px-6 md:px-12 py-5 flex justify-between text-[10px] md:text-xs tracking-[0.2em] uppercase text-white/30">
        <span>Nairobi · Worldwide</span>
        <span>Creative chaos since 2026</span>
        <span>Scroll / Discover</span>
      </div>

    </section>
  );
}

export default Hero;
