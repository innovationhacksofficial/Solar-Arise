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
import WhatsAppButton from './components/ui/WhatsAppButton.jsx';

export default function App() {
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
        <About />
        <SolarSolutions />
        <Benefits />
        <InstallationProcess />
        <Projects />
        <TestimonialsFAQs />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
