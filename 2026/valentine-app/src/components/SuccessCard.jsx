import { motion } from 'framer-motion';
import { Wine, Utensils, Heart, Calendar } from 'lucide-react';

// Pre-generate confetti configuration
const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  color: ['#9333ea', '#3b82f6', '#ec4899', '#f59e0b'][i % 4],
  left: Math.random() * 100,
  xOffset: (Math.random() - 0.5) * 200,
  rotation: Math.random() > 0.5 ? 1 : -1,
  duration: 2 + Math.random() * 2,
  delay: Math.random() * 1.5,
}));

const SuccessCard = ({ isSuccess }) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: isSuccess ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      style={{ pointerEvents: isSuccess ? 'auto' : 'none' }}
    >
      <motion.div
        className="relative bg-white rounded-2xl shadow-2xl overflow-hidden max-w-md w-full"
        initial={{ scale: 0.5, y: 100, rotateX: -30 }}
        animate={{ 
          scale: isSuccess ? 1 : 0.5, 
          y: isSuccess ? 0 : 100,
          rotateX: isSuccess ? 0 : -30
        }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 20,
          delay: 0.2
        }}
      >
        {/* Ticket tear effect - top */}
        <div className="absolute top-0 left-0 right-0 h-6 flex">
          {[...Array(20)].map((_, i) => (
            <div 
              key={`top-${i}`}
              className="flex-1 h-3 bg-gray-100 rounded-b-full"
            />
          ))}
        </div>

        {/* Ticket header */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-8 pt-10 pb-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isSuccess ? 1 : 0, y: isSuccess ? 0 : 20 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center justify-center gap-2 mb-2">
              <Heart className="w-6 h-6 fill-white" />
              <span className="text-sm font-medium uppercase tracking-widest">Confirmed</span>
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <h2 className="text-3xl font-bold text-center">Date Night</h2>
            <p className="text-center text-white/80 mt-1">Admit One</p>
          </motion.div>
        </div>

        {/* Ticket body */}
        <div className="px-8 py-8 bg-white">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: isSuccess ? 1 : 0 }}
            transition={{ delay: 0.6 }}
          >
            {/* Restaurant */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <Utensils className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="text-xl font-bold text-gray-900">Murphy's</p>
              </div>
            </div>

            {/* Date */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Date</p>
                <p className="text-xl font-bold text-gray-900">February 13 & 14, 2026</p>
              </div>
            </div>

            {/* Menu */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <Wine className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Menu</p>
                <p className="text-xl font-bold text-gray-900">This cutie pie </p>
              </div>
            </div>

            {/* Decorative line */}
            <div className="border-t-2 border-dashed border-gray-300 my-6" />

            {/* Sweet message */}
            <motion.p 
              className="text-center text-gray-600 italic"
              initial={{ opacity: 0 }}
              animate={{ opacity: isSuccess ? 1 : 0 }}
              transition={{ delay: 0.8 }}
            >
              "Looking forward to our special night together!"
            </motion.p>

            {/* GIF placeholder - Add your GIF to /public/celebration.gif */}
            <motion.div 
              className="flex justify-center mt-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isSuccess ? 1 : 0, scale: isSuccess ? 1 : 0.8 }}
              transition={{ delay: 1 }}
            >
              <div className="w-48 h-48 rounded-lg overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center border-2 border-dashed border-purple-300">
                {/* 
                  INSTRUCTIONS: 
                  1. Add your GIF file to: /valentine-app/public/celebration.gif
                  2. Replace the placeholder below with: <img src="/celebration.gif" alt="Celebration" className="w-full h-full object-cover" />
                */}
                <div className="text-center p-4">
                  <img src="/celebration.gif" alt="Celebration" className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>
            <p className="text-center text-xs text-gray-400 mt-2">💖</p>
          </motion.div>
        </div>

        {/* Ticket tear effect - bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-6 flex">
          {[...Array(20)].map((_, i) => (
            <div 
              key={`bottom-${i}`}
              className="flex-1 h-3 bg-gray-100 rounded-t-full"
            />
          ))}
        </div>

        {/* Decorative confetti - Falls from top to bottom of entire card */}
        {isSuccess && (
          <div className="absolute inset-0 pointer-events-none" style={{ overflow: 'visible' }}>
            {CONFETTI.map((confetti) => (
              <motion.div
                key={`confetti-${confetti.id}`}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: confetti.color,
                  left: `${confetti.left}%`,
                  top: 0,
                }}
                initial={{ y: -20, opacity: 1 }}
                animate={{
                  y: [0, 800],
                  x: [0, confetti.xOffset],
                  rotate: [0, 360 * confetti.rotation],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: confetti.duration,
                  delay: confetti.delay,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default SuccessCard;