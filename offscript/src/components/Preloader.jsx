
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500;
    const interval = 25;
    const increment = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((previous) => {
        const next = Math.min(previous + increment, 100);

        if (next >= 100) {
          clearInterval(timer);

          setTimeout(() => {
            onComplete();
          }, 500);
        }

        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#101010] flex flex-col items-center justify-center overflow-hidden"
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* Rotating rings */}
      <div className="relative w-32 h-32 flex items-center justify-center mb-12">

        <motion.div
          className="absolute inset-0 rounded-full border border-[#D7FF35]/30 border-t-[#D7FF35]"
          animate={{ rotate: 360 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute w-20 h-20 rounded-full border border-[#D7FF35]/50 border-b-[#D7FF35]"
          animate={{ rotate: -360 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <span className="text-[#D7FF35] text-xs font-bold tracking-widest">
          OS
        </span>

      </div>

      {/* Branding */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-black tracking-tighter text-[#F3F0E8]"
      >
        OFFSCRIPT<span className="text-[#D7FF35]">®</span>
      </motion.h1>

      <p className="text-xs tracking-[0.4em] uppercase text-white/40 mt-3">
        Beyond the ordinary.
      </p>

      {/* Progress */}
      <div className="absolute bottom-12 left-8 right-8">

        <div className="flex justify-between mb-3 text-xs tracking-widest">
          <span className="text-white/40">INITIALIZING EXPERIENCE</span>

          <span className="text-[#D7FF35]">
            {Math.floor(progress)}%
          </span>
        </div>

        <div className="h-[2px] bg-white/10 w-full">
          <motion.div
            className="h-full bg-[#D7FF35]"
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>
    </motion.div>
  );
}

export default Preloader;
