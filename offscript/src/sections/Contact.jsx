
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import MagneticButton from "../components/MagneticButton";

function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-screen bg-[#101010] text-[#F3F0E8] px-6 md:px-12 pt-32 pb-10 overflow-hidden"
    >
      <div className="flex justify-between text-xs tracking-[0.3em] uppercase text-white/40 mb-32">
        <span>004 — The Beginning</span>
        <span>End of transmission</span>
      </div>

      <div className="relative z-10">
        <p className="text-[#D7FF35] text-xs tracking-[0.4em] uppercase mb-8">
          Have something in mind?
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="text-[18vw] font-black leading-[0.8] tracking-[-0.1em]"
        >
          LET'S
          <br />
          TALK<span className="text-[#D7FF35]">.</span>
        </motion.h2>

        <div className="mt-16">
          <MagneticButton>
            <a
              href="mailto:hello@offscript.studio"
              className="inline-flex items-center gap-5 bg-[#D7FF35] text-black rounded-full px-8 py-5 text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform"
            >
              Start a conversation
              <ArrowUpRight size={18} />
            </a>
          </MagneticButton>
        </div>
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute right-[-15%] top-[20%] w-[50vw] h-[50vw] rounded-full border border-[#D7FF35]/10 pointer-events-none"
      >
        <div className="absolute top-0 left-1/2 w-4 h-4 rounded-full bg-[#D7FF35]" />
      </motion.div>

      <footer className="relative z-10 mt-40 border-t border-white/10 pt-8">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="text-2xl font-black tracking-tighter">
              OFFSCRIPT<span className="text-[#D7FF35]">®</span>
            </h3>
            <p className="text-xs text-white/40 mt-2">
              Beyond the ordinary.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-white/50 hover:text-[#D7FF35] transition-colors">
              <Github />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-white/50 hover:text-[#D7FF35] transition-colors">
              <Linkedin />
            </a>
            <a href="mailto:hello@offscript.studio" aria-label="Email" className="text-white/50 hover:text-[#D7FF35] transition-colors">
              <Mail />
            </a>
          </div>

          <p className="text-xs text-white/30">
            © 2026 OFFSCRIPT. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </section>
  );
}

export default Contact;
