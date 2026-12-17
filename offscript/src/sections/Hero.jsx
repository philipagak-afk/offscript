
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import KineticText from "../components/KineticText";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#101010] text-[#F3F0E8] overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] max-w-[600px] max-h-[600px] rounded-full border border-white/[0.04]" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[65vw] h-[65vw] max-w-[400px] max-h-[400px] rounded-full border border-white/[0.05]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 min-h-[75vh] flex flex-col justify-center px-5 sm:px-6 md:px-12 pt-28 pb-12">

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-[#D7FF35] text-[10px] sm:text-xs md:text-sm tracking-[0.25em] sm:tracking-[0.35em] uppercase mb-8"
        >
          Independent creative universe — 001
        </motion.p>

        <div className="relative">

          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3.5rem,17vw,15rem)] leading-[0.78] font-black tracking-[-0.09em] uppercase whitespace-nowrap"
          >
            <KineticText text="THINK" />
          </motion.h1>

          <div className="flex items-center gap-2 sm:gap-4 md:gap-8">

            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.9, duration: 0.8, type: "spring" }}
              className="hidden sm:flex w-[10vw] h-[10vw] max-w-[130px] max-h-[130px] bg-[#D7FF35] rounded-full items-center justify-center text-black shrink-0"
            >
              <ArrowUpRight size={32} className="md:w-12 md:h-12" strokeWidth={1.5} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2.8rem,12vw,15rem)] md:text-[12vw] lg:text-[15vw] leading-[0.85] font-black tracking-[-0.09em] uppercase text-[#D7FF35] whitespace-nowrap"
            >
              <KineticText text="DIFFERENT." />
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
            className="absolute right-[5%] top-[-18%] w-10 h-10 sm:w-12 sm:h-12 md:w-20 md:h-20 border border-[#D7FF35] rounded-full"
          >
            <div className="absolute inset-2 bg-[#D7FF35] rounded-full opacity-20 blur-md" />
          </motion.div>

        </div>

        {/* Bottom content */}
        <div className="mt-16 md:mt-20 flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10">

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
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0">
              <ArrowDown size={18} className="text-[#D7FF35]" />
            </div>

            <span className="text-xs tracking-[0.25em] uppercase text-white/40">
              Scroll to explore
            </span>
          </motion.div>

        </div>

      </div>

      {/* Footer information */}
      <div className="relative z-10 border-t border-white/10 px-5 sm:px-6 md:px-12 py-5 grid grid-cols-2 gap-3 sm:flex sm:justify-between sm:gap-4 text-[9px] sm:text-[10px] md:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white/30">
        <span>Nairobi · Worldwide</span>
        <span className="text-right sm:text-left">Creative chaos since 2026</span>
        <span className="col-span-2 sm:col-span-1">Scroll / Discover</span>
      </div>

    </section>
  );
}

export default Hero;
