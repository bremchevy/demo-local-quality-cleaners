import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ConceptBanner, Nav } from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import BuildYourClean from './components/BuildYourClean.jsx';
import Areas from './components/Areas.jsx';
import WhyUs from './components/WhyUs.jsx';
import Reviews from './components/Reviews.jsx';
import FAQ from './components/FAQ.jsx';
import QuoteForm from './components/QuoteForm.jsx';
import Footer from './components/Footer.jsx';
import { Divider } from './components/ui.jsx';

const scrollTo = (id) => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};

export default function App() {
  const [service, setService] = useState('house');
  const [prefill, setPrefill] = useState(null);

  const pickService = (id) => {
    setService(id);
    scrollTo('build');
  };

  const sendToQuote = (data) => {
    setPrefill({ ...data, at: Date.now() });
    scrollTo('quote');
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-navy-700 focus:shadow-lift">
        Skip to content
      </a>
      <ConceptBanner />
      <Nav />
      <main id="main">
        <Hero />
        <Divider top="bg-ice" bottom="fill-white" />
        <Services onPick={pickService} />
        <Divider top="bg-white" bottom="fill-navy-700" flip />
        <BuildYourClean service={service} setService={setService} onSend={sendToQuote} />
        <Divider top="bg-navy-700" bottom="fill-ice" />
        <Areas />
        <Divider top="bg-ice" bottom="fill-white" flip />
        <WhyUs />
        <Divider top="bg-white" bottom="fill-navy-800" />
        <Reviews />
        <Divider top="bg-navy-800" bottom="fill-white" flip />
        <FAQ />
        <Divider top="bg-white" bottom="fill-ice" />
        <QuoteForm prefill={prefill} />
      </main>
      <Divider top="bg-ice" bottom="fill-navy-950" flip />
      <Footer />
    </MotionConfig>
  );
}
