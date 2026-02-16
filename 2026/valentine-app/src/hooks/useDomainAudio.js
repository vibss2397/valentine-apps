import { useEffect, useRef, useCallback } from 'react';

// Custom hook for playing domain expansion sound
export const useDomainAudio = () => {
  const audioContextRef = useRef(null);

  const playBassDrop = useCallback(() => {
    try {
      // Create audio context on user interaction
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      
      // Create a lowpass filter to remove harsh high frequencies
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.Q.setValueAtTime(1, ctx.currentTime);
      
      // Connect filter to destination
      filter.connect(ctx.destination);
      
      // Main oscillator - using triangle wave (much smoother than sawtooth)
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(filter);
      
      // Deeper bass drop effect (lower starting frequency)
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(80, ctx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(25, ctx.currentTime + 1.2);
      
      // Smoother volume envelope with lower volume
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.25, ctx.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
      
      // Play
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + 1.5);
      
      // Second oscillator for sub-bass depth (sine wave - pure bass)
      const subOscillator = ctx.createOscillator();
      const subGain = ctx.createGain();
      
      subOscillator.connect(subGain);
      subGain.connect(filter);
      
      subOscillator.type = 'sine';
      subOscillator.frequency.setValueAtTime(40, ctx.currentTime);
      subOscillator.frequency.exponentialRampToValueAtTime(15, ctx.currentTime + 1.2);
      
      subGain.gain.setValueAtTime(0, ctx.currentTime);
      subGain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.1);
      subGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
      
      subOscillator.start(ctx.currentTime);
      subOscillator.stop(ctx.currentTime + 1.5);
      
    } catch (error) {
      console.log('Audio playback failed (likely due to browser policy):', error);
    }
  }, []);

  const playSuccessChime = useCallback(() => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      
      // Play a happy major chord arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C major chord
      
      notes.forEach((freq, index) => {
        const oscillator = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.1);
        
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime + index * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + index * 0.1 + 0.8);
        
        oscillator.start(ctx.currentTime + index * 0.1);
        oscillator.stop(ctx.currentTime + index * 0.1 + 0.8);
      });
    } catch (error) {
      console.log('Audio playback failed:', error);
    }
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, []);

  return { playBassDrop, playSuccessChime };
};

export default useDomainAudio;