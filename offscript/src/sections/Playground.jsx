
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
  const sectionRef = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 80, damping: 20 });
  const springY = useSpring(y, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();

    x.set((e.clientX - rect.left - rect.width / 2) * 0.04);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.04);
  };

  return (
    <section
      ref={sectionRef}
      id="playground"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#101010] text-[#F3F0E8] px-6 md:px-12 py-32 overflow-hidden"
    >
      <div className="flex justify-between text-xs tracking-[0.3em] uppercase text-white/40 mb-24">
        <span>002 — The Playground</span>
        <span>Experiment without limits</span>
      </div>

      <div className="relative z-10">
        <h2 className="text-[16vw] font-black leading-[0.8] tracking-[-0.09em]">
          PLAY
        </h2>

        <div className="flex items-center gap-4">
          <h2 className="text-[16vw] font-black leading-[0.8] tracking-[-0.09em]">
            WITH
          </h2>
          <span className="text-[#D7FF35] text-sm md:text-xl tracking-widest">
            THE<br />UNEXPECTED.
          </span>
        </div>
      </div>

      <motion.div
        style={{ x: springX, y: springY }}
        className="absolute top-[35%] right-[15%] w-40 h-40 md:w-64 md:h-64"
      >
        <FloatingObject className="w-full h-full">
          <div className="w-full h-full rounded-full bg-[#D7FF35] shadow-[0_0_80px_rgba(215,255,53,0.2)] flex items-center justify-center">
            <span className="text-black text-5xl font-black">+</span>
          </div>
        </FloatingObject>
      </motion.div>

      <FloatingObject
        className="absolute bottom-[15%] left-[15%] w-24 h-24 md:w-36 md:h-36"
        delay={1}
      >
        <div className="w-full h-full rounded-2xl border border-[#D7FF35] rotate-12 flex items-center justify-center">
          <span className="text-[#D7FF35] text-3xl">✳</span>
        </div>
      </FloatingObject>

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
