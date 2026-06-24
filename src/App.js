// src/App.js
import React, { useEffect } from 'react';
import VideoScrubHero from './components/VideoScrubHero/VideoScrubHero';
import Lenis from '@studio-freight/lenis';

function App() {
  // Initialize Lenis for smooth scrolling once at the top level of the app
  useEffect(() => {
    const lenis = new Lenis();
    let rafId;

    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div>
      <VideoScrubHero />
      {/* Add other content below the hero section to enable scrolling */}
      <div style={{ height: '200vh', background: '#111', color: 'white', textAlign: 'center', paddingTop: '50px' }}>
        <h2>More Content Here</h2>
      </div>
    </div>
  );
}

export default App;
