
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import InteractiveObject from "../components/InteractiveObject";
import KineticText from "../components/KineticText";

function FloatingObject({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -25, 0],
        rotate: [0, 8, -8, 0],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

function Playground() {
  return (
    <section
      id="playground"
      className="relative min-h-screen bg-[#101010] text-[#F3F0E8] px-6 md:px-12 py-32 overflow-hidden"
    >
      <div className="flex justify-between text-xs tracking-[0.3em] uppercase text-white/40 mb-24">
        <span>002 — The Playground</span>
        <span>Experiment without limits</span>
      </div>

      <div className="relative z-10">
        <h2 className="text-[16vw] font-black leading-[0.8] tracking-[-0.09em]">
          <KineticText text="PLAY" />
        </h2>

        <div className="flex items-center gap-4">
          <h2 className="text-[16vw] font-black leading-[0.8] tracking-[-0.09em]">
            <KineticText text="WITH" />
          </h2>

          <span className="text-[#D7FF35] text-sm md:text-xl tracking-widest">
            THE<br />UNEXPECTED.
          </span>
        </div>
      </div>

      {/* Interactive lime sphere */}
      <InteractiveObject className="absolute top-[35%] right-[15%] w-40 h-40 md:w-64 md:h-64">
        <FloatingObject className="w-full h-full">
          <div className="w-full h-full rounded-full bg-[#D7FF35] shadow-[0_0_80px_rgba(215,255,53,0.2)] flex items-center justify-center">
            <span className="text-black text-5xl font-black">+</span>
          </div>
        </FloatingObject>
      </InteractiveObject>

      {/* Floating outlined square */}
      <FloatingObject
        className="absolute bottom-[15%] left-[15%] w-24 h-24 md:w-36 md:h-36"
        delay={1}
      >
        <div className="w-full h-full rounded-2xl border border-[#D7FF35] rotate-12 flex items-center justify-center">
          <span className="text-[#D7FF35] text-3xl">✳</span>
        </div>
      </FloatingObject>

      {/* Floating circle */}
      <FloatingObject
        className="absolute top-[20%] right-[10%] w-12 h-12"
        delay={2}
      >
        <div className="w-full h-full rounded-full border border-white/40" />
      </FloatingObject>

      <div className="absolute bottom-12 right-12">
        <a
          href="#gallery"
          className="flex items-center gap-3 text-xs uppercase tracking-widest text-white/50 hover:text-[#D7FF35] transition-colors"
        >
          Enter the visual universe
          <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-black text-white/[0.02] pointer-events-none">
        OS
      </div>
    </section>
  );
}

export default Playground;
