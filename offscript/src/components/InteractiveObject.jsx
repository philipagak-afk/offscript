
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

function InteractiveObject({ children, className = "" }) {
  const objectRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 150,
    damping: 15,
  });

  const springY = useSpring(mouseY, {
    stiffness: 150,
    damping: 15,
  });

  const handleMouseMove = (event) => {
    if (!objectRef.current) return;

    const rect = objectRef.current.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    mouseX.set(x * 0.2);
    mouseY.set(y * 0.2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={objectRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
      whileHover={{
        scale: 1.08,
        rotate: 5,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 12,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default InteractiveObject;
