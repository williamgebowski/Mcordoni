import { useEffect, useState } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import Environments from './sections/Environments';
import Differentials from './sections/Differentials';
import Portfolio from './sections/Portfolio';
import Process from './sections/Process';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isAppReady, setIsAppReady] = useState(false);
  const [isSiteVisible, setIsSiteVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isAppReady) {
      // small entrance fade
      const t = window.setTimeout(() => setIsSiteVisible(true), 40);
      return () => window.clearTimeout(t);
    }
  }, [isAppReady]);

  if (!isAppReady) {
    return <LoadingScreen durationMs={3000} onFinish={() => setIsAppReady(true)} />;
  }

  return (
    <div
      className={`min-h-screen bg-background transition-opacity duration-700 ${
        isSiteVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Navigation scrollY={scrollY} />
      <main>
        <Hero />
        <About />
        <Environments />
        <Differentials />
        <Portfolio />
        <Process />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
