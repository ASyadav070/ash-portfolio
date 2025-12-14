import { motion } from 'framer-motion';

const SplitText = ({ text, className = '', delay = 0 }) => {
  // Split text into individual letters
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.05, 
        delayChildren: delay / 1000,
        ease: "easeOut"
      },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 120,
        mass: 0.8,
      },
    },
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.8,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 120,
      },
    },
  };

  return (
    <motion.div
      style={{ display: 'inline-block', overflow: 'hidden' }}
      variants={container}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {letters.map((letter, index) => (
        <motion.span 
            variants={child} 
            key={index}
            style={{ display: 'inline-block' }}
        >
          {/* If the character is a space, we need to render a non-breaking space */}
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default SplitText;