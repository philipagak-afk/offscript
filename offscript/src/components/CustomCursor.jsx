
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

      setVisible(true);
    };

    const handleHover = (e) => {
      setHovering(
        Boolean(
          e.target.closest("a, button, [data-cursor]")
        )
      );
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, []);

  return (
    <>
      <motion.div
        className="hidden md:block fixed top-0 left-0 z-[9998] pointer-events-none rounded-full bg-[#D7FF35]"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: hovering ? 2.5 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28,
        }}
        style={{
          width: 8,
          height: 8,
        }}
      />

      <motion.div
        className="hidden md:block fixed top-0 left-0 z-[9997] pointer-events-none rounded-full border border-[#D7FF35]/50"
        animate={{
          x: position.x - 20,
          y: position.y - 20,
          scale: hovering ? 1.5 : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 18,
        }}
        style={{
          width: 40,
          height: 40,
        }}
      />
    </>
  );
}

export default CustomCursor;
