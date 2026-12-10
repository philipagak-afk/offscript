
import { motion } from "framer-motion";

function RevealText({
  children,
  className = "",
  delay = 0,
}) {
  const words = children.split(" ");

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  const wordAnimation = {
    hidden: {
      y: "110%",
      opacity: 0,
      rotateX: -70,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.span
      className={`inline-flex flex-wrap ${className}`}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        amount: 0.3,
      }}
    >
      {words.map((word, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden mr-[0.25em]"
        >
          <motion.span
            className="inline-block"
            variants={wordAnimation}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default RevealText;
