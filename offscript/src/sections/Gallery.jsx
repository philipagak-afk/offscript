
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "DIGITAL CHAOS",
    category: "Creative Direction / 2026",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be6?w=1200",
    color: "#D7FF35",
  },
  {
    number: "02",
    title: "BEYOND FORM",
    category: "Digital Experience / 2026",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200",
    color: "#FF694A",
  },
  {
    number: "03",
    title: "NEW DIMENSIONS",
    category: "Visual Experiment / 2026",
    image:
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200",
    color: "#A8B5FF",
  },
];

function Gallery() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.5%"]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="relative h-[300vh] bg-[#F3F0E8] text-[#101010]"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        <div className="absolute top-10 left-6 md:left-12 right-6 md:right-12 flex justify-between text-xs tracking-[0.3em] uppercase">
          <span>003 — The Visual Universe</span>
          <span>Selected Experiments</span>
        </div>

        <motion.div
          style={{ x }}
          className="flex gap-8 px-6 md:px-12 w-max"
        >
          {projects.map((project) => (
            <div
              key={project.number}
              className="relative w-[85vw] md:w-[70vw] h-[65vh] shrink-0 overflow-hidden bg-[#101010]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-80"
              />

              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute top-8 left-8 text-white text-xs tracking-widest">
                EXPERIMENT — {project.number}
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end text-white">
                <div>
                  <p className="text-xs tracking-widest mb-4 text-white/60">
                    {project.category}
                  </p>

                  <h3 className="text-4xl md:text-7xl font-black tracking-tighter">
                    {project.title}
                  </h3>
                </div>

                <div
                  style={{ backgroundColor: project.color }}
                  className="w-12 h-12 rounded-full flex items-center justify-center text-black"
                >
                  <ArrowUpRight />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-10 left-6 md:left-12 right-6 md:right-12 flex justify-between text-xs tracking-widest uppercase">
          <span>Scroll to explore</span>
          <span>03 / 03</span>
        </div>
      </div>
    </section>
  );
}

export default Gallery;
