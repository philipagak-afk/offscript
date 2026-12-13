
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "../components/RevealText";

gsap.registerPlugin(ScrollTrigger);

function Manifesto() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".manifesto-line",
        {
          y: 120,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.to(".manifesto-accent", {
        color: "#D7FF35",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
          end: "bottom 50%",
          scrub: true,
        },
      });

      gsap.to(".manifesto-orbit", {
        rotation: 360,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="manifesto"
      className="relative min-h-screen bg-[#F3F0E8] text-[#101010] px-6 md:px-12 py-32 overflow-hidden"
    >
      {/* Section label */}
      <div className="flex justify-between items-center mb-32">
        <span className="text-xs uppercase tracking-[0.3em]">
          001 — The Manifesto
        </span>

        <span className="text-xs uppercase tracking-[0.3em]">
          Our Philosophy
        </span>
      </div>

      {/* Animated typography */}
       <div className="relative z-10 max-w-6xl">

  <h2 className="text-[13vw] md:text-[10vw] font-black leading-[0.85] tracking-[-0.08em] uppercase overflow-hidden">
    <span className="manifesto-line block">
      <RevealText>WE DON'T</RevealText>
    </span>
  </h2>

  <h2 className="text-[13vw] md:text-[10vw] font-black leading-[0.85] tracking-[-0.08em] uppercase overflow-hidden">
    <span className="manifesto-line block manifesto-accent">
      <RevealText>FOLLOW.</RevealText>
    </span>
  </h2>

  <h2 className="text-[13vw] md:text-[10vw] font-black leading-[0.85] tracking-[-0.08em] uppercase overflow-hidden">
    <span className="manifesto-line block">
      <RevealText>WE CREATE</RevealText>
    </span>
  </h2>

  <h2 className="text-[13vw] md:text-[10vw] font-black leading-[0.85] tracking-[-0.08em] uppercase overflow-hidden">
    <span className="manifesto-line block">
      <RevealText>THE RULES.</RevealText>
    </span>
  </h2>

</div>

      {/* Description */}
      <div className="mt-24 flex flex-col md:flex-row justify-between gap-12 items-end">

        <p className="max-w-md text-base md:text-lg leading-relaxed text-black/60">
          We believe the internet should be more than
          information on a screen. It should be an experience.
          Something unexpected. Something unforgettable.
        </p>

        <div className="relative w-32 h-32 flex items-center justify-center">

          <div className="manifesto-orbit absolute inset-0 rounded-full border border-black/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#D7FF35] rounded-full" />
          </div>

          <span className="text-xs font-bold tracking-widest">
            OFFSCRIPT®
          </span>

        </div>

      </div>

      <div className="absolute bottom-8 right-12 text-xs tracking-widest text-black/30">
        END OF TRANSMISSION — 001
      </div>

    </section>
  );
}

export default Manifesto;
