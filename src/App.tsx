import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { ThemeProvider } from './context/ThemeContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero360 } from './components/Hero360';
import { AboutAndMarquee } from './components/AboutAndMarquee';
import { SelectedWork } from './components/SelectedWork';
import { SkillsAndServices } from './components/SkillsAndServices';
import { ProofAndContact } from './components/ProofAndContact';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    const updateLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#070708] text-[#f5f5f7] transition-colors duration-300">
        <Preloader progress={loadProgress} isLoaded={isLoaded} />
        <CustomCursor />
        <Navbar />
        <main>
          <Hero360
            totalFrames={126}
            darkFramePrefix="/frames/frame_"
            lightFramePrefix="/frames-light/frame_"
            frameExtension=".png"
            onLoadProgress={setLoadProgress}
            onLoadComplete={() => setTimeout(() => setIsLoaded(true), 250)}
          />
          <AboutAndMarquee />
          <SelectedWork />
          <SkillsAndServices />
          <ProofAndContact />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
