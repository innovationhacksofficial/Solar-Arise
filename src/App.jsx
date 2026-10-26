import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp } from 'lucide-react';
import Header from './components/layout/Header.jsx';
import Footer from './components/layout/Footer.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import SolarSolutions from './sections/SolarSolutions.jsx';
import Benefits from './sections/Benefits.jsx';
import InstallationProcess from './sections/InstallationProcess.jsx';
import Projects from './sections/Projects.jsx';
import TestimonialsFAQs from './sections/TestimonialsFAQs.jsx';
import Contact from './sections/Contact.jsx';
import BannerSection from './sections/BannerSection.jsx';
import WhatsAppButton from './components/ui/WhatsAppButton.jsx';
import CallButton from './components/ui/CallButton.jsx';
import AdminPanel from './pages/AdminPanel.jsx';

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-[5.5rem] right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white border border-border text-forest-900 shadow-float hover:bg-forest-50 hover:scale-105 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-700"
        >
          <ChevronUp size={20} strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* Simple client-side route: /admin shows the admin panel */
function useRoute() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  return path;
}

export default function App() {
  const path = useRoute();

  /* Admin panel route */
  if (path === '/admin') {
    return <AdminPanel />;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-forest-900 focus:text-white focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <BannerSection />
        <About />
        <SolarSolutions />
        <Benefits />
        <InstallationProcess />
        <Projects />
        <TestimonialsFAQs />
        <Contact />
      </main>

      <Footer />
      <CallButton />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
