import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GLITCH_STAGES = ['NO', 'N@', '#O', 'Y$', 'YES'];

const BOUNCE_POSITIONS = [
  { x: -150, y: -100, rotate: -15 },  // Top left
  { x: 150, y: -80, rotate: 20 },     // Top right
  { x: -120, y: 80, rotate: -25 },    // Bottom left
  { x: 130, y: 100, rotate: 15 },     // Bottom right
  { x: -180, y: 0, rotate: -10 },    // Far left
  { x: 160, y: -50, rotate: 30 },     // Upper right
  { x: 0, y: 0, rotate: 0 },          // Back to center
];

const GlitchText = ({ onStageClick, onSuccessClick }) => {
  const [currentStage, setCurrentStage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentPosition, setCurrentPosition] = useState(6); // Start at center (index 6)
  const [isGlitching, setIsGlitching] = useState(false);

  const handleClick = useCallback(() => {
    if (isAnimating) return; // Prevent clicking during animation
    
    const isFinalStage = currentStage >= GLITCH_STAGES.length - 1;
    
    if (isFinalStage) {
      // Final stage - trigger success
      onSuccessClick();
      return;
    }
    
    // Start animation
    setIsAnimating(true);
    setIsGlitching(true);
    
    let positionIndex = 0;
    
    // Bounce sequence - button flies around crazy
    const bounceInterval = setInterval(() => {
      if (positionIndex < BOUNCE_POSITIONS.length - 1) {
        positionIndex++;
        setCurrentPosition(positionIndex);
      } else {
        // Animation complete - snap back to center
        clearInterval(bounceInterval);
        setCurrentPosition(6); // Back to center
        setIsGlitching(false);
        
        // Advance to next stage after a brief pause
        setTimeout(() => {
          setCurrentStage(prev => prev + 1);
          setIsAnimating(false);
        }, 300);
      }
    }, 250); // Faster bounce for more energy
    
    // Notify parent that domain was activated
    onStageClick();
    
  }, [currentStage, isAnimating, onStageClick, onSuccessClick]);

  const currentText = GLITCH_STAGES[currentStage];
  const isFinalStage = currentStage >= GLITCH_STAGES.length - 1;
  
  // Determine button style based on stage
  const getButtonStyle = () => {
    if (currentStage === 0) {
      // Original NO - red
      return 'bg-red-500 hover:bg-red-600 shadow-red-500/30';
    } else if (isFinalStage) {
      // Final YES - purple
      return 'bg-purple-600 hover:bg-purple-700 shadow-purple-500/50';
    } else {
      // Transition stages - glitchy purple/pink
      return 'bg-fuchsia-600 hover:bg-fuchsia-700 shadow-fuchsia-500/50';
    }
  };

  return (
    <motion.button
      className={`min-w-[140px] px-10 py-3.5 rounded-full font-medium text-[17px] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-opacity-50 text-white shadow-lg relative overflow-hidden group touch-manipulation ${getButtonStyle()}`}
      onClick={handleClick}
      animate={{ 
        x: BOUNCE_POSITIONS[currentPosition].x,
        y: BOUNCE_POSITIONS[currentPosition].y,
        rotate: BOUNCE_POSITIONS[currentPosition].rotate,
        scale: isGlitching ? [1, 1.15, 0.85, 1.1, 0.9, 1] : 1,
      }}
      whileHover={!isAnimating ? { 
        scale: 1.05, 
        boxShadow: '0 0 30px rgba(147, 51, 234, 0.8)',
      } : {}}
      whileTap={!isAnimating ? { scale: 0.95 } : {}}
      transition={{ 
        type: "spring",
        stiffness: isAnimating ? 400 : 300,
        damping: isAnimating ? 12 : 15,
        mass: 0.7
      }}
      style={{
        position: currentStage > 0 ? 'absolute' : 'relative',
        zIndex: 50,
        cursor: isAnimating ? 'not-allowed' : 'pointer',
      }}
    >
      <motion.span 
        className="relative z-10 inline-block min-w-[40px] text-center"
        animate={{
          textShadow: isGlitching 
            ? [
                '2px 0 #ff00ff, -2px 0 #00ffff',
                '-2px 0 #ff00ff, 2px 0 #00ffff',
                '2px 0 #ff00ff, -2px 0 #00ffff',
                '-2px 0 #ff00ff, 2px 0 #00ffff'
              ]
            : isFinalStage 
              ? '0 0 20px rgba(168, 85, 247, 0.8)'
              : 'none',
          scale: isGlitching ? [1, 1.3, 0.8, 1.2, 1] : 1,
        }}
        transition={{
          duration: 0.08,
          repeat: isGlitching ? Infinity : 0
        }}
      >
        {currentText}
      </motion.span>
      
      {/* Glitch overlay during animation */}
      <motion.span 
        className="absolute inset-0 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600"
        animate={{
          opacity: isGlitching ? [0, 0.6, 0, 0.8, 0] : 0,
        }}
        transition={{
          duration: 0.1,
          repeat: isGlitching ? Infinity : 0
        }}
      />
      
      {/* RGB split effect during glitch */}
      {isGlitching && (
        <>
          <span className="absolute inset-0 flex items-center justify-center text-cyan-400 opacity-60 font-medium text-[17px]"
            style={{ transform: 'translate(-3px, 0)' }}>
            {currentText}
          </span>
          <span className="absolute inset-0 flex items-center justify-center text-fuchsia-400 opacity-60 font-medium text-[17px]"
            style={{ transform: 'translate(3px, 0)' }}>
            {currentText}
          </span>
        </>
      )}
      
      {/* Subtle pulse for final stage */}
      {isFinalStage && !isAnimating && (
        <motion.span 
          className="absolute inset-0 rounded-full"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(147, 51, 234, 0.4)',
              '0 0 0 10px rgba(147, 51, 234, 0)',
            ]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
          }}
        />
      )}
    </motion.button>
  );
};

export default GlitchText;