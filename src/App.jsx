import { useEffect } from 'react';
import Lenis from 'lenis';
import Hero from './components/Hero.jsx';
import { Features, Numbers, Pricing, Results, Trainer } from './components/Sections.jsx';
import Footer from './components/Footer.jsx';
import { Gradients } from './components/ui.jsx';

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 2, autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);
  return (
    <main>
      <Gradients />
      <Hero />
      <Numbers />
      <Features />
      <Trainer />
      <Pricing />
      <Results />
      <Footer />
    </main>
  );
}
