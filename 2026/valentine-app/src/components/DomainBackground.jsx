import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

// Pre-generate arrays for desktop (150 stars, 12 orbs, 8 arcs)
const DESKTOP_STARS = Array.from({ length: 150 }, (_, i) => ({
  id: i,
  angle: (i / 150) * 360 + (Math.random() - 0.5) * 20,
  distance: 10 + Math.random() * 45,
  size: Math.random() < 0.1 ? 3 : Math.random() < 0.35 ? 2 : 1,
  opacity: 0.3 + Math.random() * 0.7,
  twinkleDuration: 2 + Math.random() * 2,
  twinkleDelay: Math.random() * 3,
}));

const DESKTOP_ORBS = Array.from({ length: 12 }, (_, i) => ({
  id: `orb-${i}`,
  size: 20 + Math.random() * 60,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: 8 + Math.random() * 12,
  delay: Math.random() * 5,
}));

const DESKTOP_ARCS = Array.from({ length: 8 }, (_, i) => ({
  id: `arc-${i}`,
  x: 10 + Math.random() * 80,
  y: 10 + Math.random() * 80,
  rotation: Math.random() * 360,
  scale: 0.5 + Math.random() * 1,
  delay: Math.random() * 3,
  repeatDelay: 2 + Math.random() * 3,
}));

// Pre-generate arrays for mobile (60 stars, 6 orbs, 4 arcs)
const MOBILE_STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  angle: (i / 60) * 360 + (Math.random() - 0.5) * 20,
  distance: 10 + Math.random() * 45,
  size: Math.random() < 0.1 ? 3 : Math.random() < 0.35 ? 2 : 1,
  opacity: 0.3 + Math.random() * 0.7,
  twinkleDuration: 2 + Math.random() * 2,
  twinkleDelay: Math.random() * 3,
}));

const MOBILE_ORBS = Array.from({ length: 6 }, (_, i) => ({
  id: `orb-${i}`,
  size: 20 + Math.random() * 60,
  x: Math.random() * 100,
  y: Math.random() * 100,
  duration: 8 + Math.random() * 12,
  delay: Math.random() * 5,
}));

const MOBILE_ARCS = Array.from({ length: 4 }, (_, i) => ({
  id: `arc-${i}`,
  x: 10 + Math.random() * 80,
  y: 10 + Math.random() * 80,
  rotation: Math.random() * 360,
  scale: 0.5 + Math.random() * 1,
  delay: Math.random() * 3,
  repeatDelay: 2 + Math.random() * 3,
}));

// Detect mobile for performance optimization
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  return isMobile;
};

const DomainBackground = ({ isDomainActive, cursorPosition }) => {
  const isMobile = useIsMobile();
  
  // Use pre-generated arrays based on device type
  const stars = isMobile ? MOBILE_STARS : DESKTOP_STARS;
  const orbs = isMobile ? MOBILE_ORBS : DESKTOP_ORBS;
  const arcs = isMobile ? MOBILE_ARCS : DESKTOP_ARCS;

  const Star = ({ angle, distance, size, opacity, twinkleDuration, twinkleDelay }) => {
    const x = 50 + distance * Math.cos((angle * Math.PI) / 180);
    const y = 50 + distance * Math.sin((angle * Math.PI) / 180);

    return (
      <div
        className="star absolute rounded-full bg-white"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: size,
          height: size,
          transform: 'translate(-50%, -50%)',
          '--star-opacity': opacity,
          '--twinkle-duration': `${twinkleDuration}s`,
          '--twinkle-delay': `${twinkleDelay}s`,
        }}
      />
    );
  };

  return (
    <motion.div
      initial={{ clipPath: "circle(0% at 55% 50%)" }}
      animate={{
        clipPath: isDomainActive
          ? `circle(150% at ${cursorPosition ? `${cursorPosition.x}px ${cursorPosition.y}px` : '50% 50%'})`
          : "circle(0% at 55% 50%)"
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-10"
      style={{ pointerEvents: 'none' }}
    >
      {/* Layer 1: Animated void gradient */}
      <motion.div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, #1a0a2e 0%, #0d0015 35%, #050208 65%, #000000 100%)'
        }}
        animate={isDomainActive && !isMobile ? {
          filter: ['hue-rotate(0deg)', 'hue-rotate(10deg)', 'hue-rotate(0deg)']
        } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Layer 2: Pulsing energy rings */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDomainActive ? 1 : 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={`ring-${i}`}
            className="absolute rounded-full border-2 border-purple-500/30"
            style={{
              width: `${200 + i * 150}px`,
              height: `${200 + i * 150}px`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.1, 0.3],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Layer 3: Center vortex eye */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: isDomainActive ? 1 : 0, 
          scale: isDomainActive ? 1 : 0 
        }}
        transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
      >
        <motion.div
          className="w-64 h-64 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(147,51,234,0.8) 0%, rgba(88,28,135,0.4) 40%, transparent 70%)',
            filter: 'blur(20px)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Layer 4: Rotating star field */}
      <motion.div
        className="absolute inset-0 star-field"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDomainActive ? 1 : 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        {stars.map((star) => (
          <Star key={star.id} {...star} />
        ))}
      </motion.div>

      {/* Layer 5: Energy orbs */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDomainActive ? 1 : 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        {orbs.map((orb) => (
          <motion.div
            key={orb.id}
            className="absolute rounded-full"
            style={{
              width: orb.size,
              height: orb.size,
              left: `${orb.x}%`,
              top: `${orb.y}%`,
              background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, rgba(147,51,234,0.3) 50%, transparent 70%)',
              filter: 'blur(8px)',
            }}
            animate={{
              x: [0, 30, -20, 0],
              y: [0, -40, 20, 0],
              scale: [1, 1.3, 0.8, 1],
              opacity: [0.4, 0.7, 0.4],
            }}
            transition={{
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Layer 6: Electric arcs / lightning */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDomainActive ? 1 : 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        {arcs.map((arc) => (
          <motion.div
            key={arc.id}
            className="absolute"
            style={{
              left: `${arc.x}%`,
              top: `${arc.y}%`,
              transform: `rotate(${arc.rotation}deg) scale(${arc.scale})`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [arc.scale, arc.scale * 1.5, arc.scale],
            }}
            transition={{
              duration: 0.3,
              delay: arc.delay,
              repeat: Infinity,
              repeatDelay: arc.repeatDelay,
            }}
          >
            <svg width="100" height="100" viewBox="0 0 100 100" className="electric-arc">
              <path
                d="M50 0 L45 25 L55 30 L40 50 L60 55 L45 75 L55 80 L50 100"
                stroke="rgba(168, 85, 247, 0.8)"
                strokeWidth="2"
                fill="none"
                filter="url(#glow)"
              />
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
            </svg>
          </motion.div>
        ))}
      </motion.div>

      {/* Layer 7: Noise/static overlay */}
      <motion.div
        className="absolute inset-0 noise-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDomainActive ? 0.03 : 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      />

      {/* Layer 8: Center vignette */}
      <div className="absolute inset-0 void-vignette" />
    </motion.div>
  );
};

export default DomainBackground;