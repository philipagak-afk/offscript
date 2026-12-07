
import { motion } from "framer-motion";

function KineticText({ text, className = "" }) {
  const letters = text.split("");

  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {letters.map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block cursor-default"
          whileHover={{
            y: -15,
            rotate: Math.random() * 30 - 15,
            scale: 1.2,
            color: "#D7FF35",
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 10,
          }}
          style={{
            whiteSpace: letter === " " ? "pre" : "normal",
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
}

export default KineticText;
