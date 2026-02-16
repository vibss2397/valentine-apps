import { motion } from 'framer-motion';

const WORDS = ["YES", "PLEASE", "MURPHY'S", "WINE", "FEB 14", "VALENTINE", "FOREVER", "SURE-HIT"];

// Pre-generate floating words outside component to avoid React 19 purity errors
const FLOATING_WORDS = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  text: WORDS[Math.floor(Math.random() * WORDS.length)],
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: 15 + Math.random() * 10, // 15-25s float duration
  delay: Math.random() * 2,
  opacity: 0.2 + Math.random() * 0.4,
  size: 0.8 + Math.random() * 0.7, // 0.8-1.5rem
}));

const FloatingWords = ({ isDomainActive }) => {

  return (
    <motion.div
      className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: isDomainActive ? 1 : 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {FLOATING_WORDS.map((word) => (
        <motion.span
          key={word.id}
          className="absolute font-bold text-white/30 select-none whitespace-nowrap"
          style={{
            left: `${word.x}%`,
            top: `${word.y}%`,
            fontSize: `${word.size}rem`,
            textShadow: '0 0 20px rgba(147, 51, 234, 0.5), 0 0 40px rgba(147, 51, 234, 0.3)',
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [word.opacity, word.opacity * 1.5, word.opacity],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: word.duration,
            delay: word.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {word.text}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default FloatingWords;