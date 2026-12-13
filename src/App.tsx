import { useEffect } from 'react';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import Demo from './sections/Demo';
import VideoIntro from './components/VideoIntro';
import Capabilities from './sections/Capabilities';
import Architecture from './sections/Architecture';
import QuickStart from './sections/QuickStart';
import Footer from './sections/Footer';
import { LocaleProvider } from './i18n';

export default function App() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === '#top') return;
    const startY = window.scrollY;
    let cancelled = false;
    const jump = () => {
      if (cancelled || Math.abs(window.scrollY - startY) > 2) return;
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      target?.scrollIntoView({ block: 'start', behavior: 'auto' });
    };
    const raf = requestAnimationFrame(() => requestAnimationFrame(jump));
    document.fonts.ready.then(jump).catch(() => undefined);
    const timer = window.setTimeout(jump, 450);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, []);

  return (
    <LocaleProvider>
      <Nav />
      <main id="main">
        <Hero />
        <div className="mid-zone">
          <VideoIntro />
          <Demo />
          <QuickStart />
          <Capabilities />
        </div>
        <Architecture />
      </main>
      <Footer />
    </LocaleProvider>
  );
}
