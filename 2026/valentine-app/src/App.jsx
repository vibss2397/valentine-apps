import { useState } from 'react';
import DomainBackground from './components/DomainBackground';
import Button from './components/Button';
import FloatingWords from './components/FloatingWords';
import GlitchText from './components/GlitchText';
import SuccessCard from './components/SuccessCard';
import useDomainAudio from './hooks/useDomainAudio';

function App() {
  const [domainActive, setDomainActive] = useState(false);
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isSuccess, setIsSuccess] = useState(false);
  const { playBassDrop, playSuccessChime } = useDomainAudio();

  const handleStageClick = (e) => {
    playBassDrop();
    // Activate domain on first click, keep it active until success
    if (!domainActive) {
      setDomainActive(true);
      setCursorPosition({ x: e?.clientX || window.innerWidth / 2, y: e?.clientY || window.innerHeight / 2 });
    }
  };

  const handleYesClick = () => {
    playSuccessChime();
    setIsSuccess(true);
  };

  return (
    <div className={`min-h-screen flex items-center justify-center transition-colors duration-500 touch-manipulation ${domainActive && !isSuccess ? 'bg-void-dark text-white' : 'bg-white text-black'}`}>
      <DomainBackground isDomainActive={domainActive && !isSuccess} cursorPosition={cursorPosition} />
      <FloatingWords isDomainActive={domainActive && !isSuccess} />
      <SuccessCard isSuccess={isSuccess} />
      
      <div className={`text-center px-4 sm:px-8 py-8 sm:py-12 max-w-lg w-[92%] sm:w-full mx-auto rounded-3xl relative z-30 shadow-sm transition-all duration-500 ${domainActive ? 'bg-white/95 backdrop-blur-sm' : 'bg-white'} ${isSuccess ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-3 tracking-tight text-gray-900" style={{ letterSpacing: '-0.02em' }}>
          Hey Bew Bews,
        </h1>
        <p className="text-base sm:text-lg mb-2 text-gray-500 font-normal">I have a serious question.</p>
        <p className="text-2xl sm:text-3xl font-semibold mb-8 sm:mb-12 mt-6 sm:mt-8 text-gray-900" style={{ letterSpacing: '-0.01em' }}>
          Will you be my Valentine?
        </p>

        <div className="relative flex flex-col sm:flex-row gap-4 sm:gap-3 justify-center items-center mt-8 sm:mt-10 min-h-[120px] sm:min-h-[80px]">
          <Button variant="yes" onClick={handleYesClick}>
            Yes
          </Button>
          <div className="relative touch-manipulation">
            <GlitchText onStageClick={handleStageClick} onSuccessClick={handleYesClick} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
