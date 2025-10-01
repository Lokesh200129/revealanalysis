import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Features from './components/Features';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import AboutPage from './pages/AboutPage';
import DataEngineeringPage from './pages/DataEngineeringPage';
import AIMLPage from './pages/AIMLPage';
import BusinessIntelligencePage from './pages/BusinessIntelligencePage';
import SeeAIInAction from './pages/AIinACTION';
import ScrollToTop from './components/ScrollToTop';
import PageTransition from './components/PageTransition';

function AppContent() {
  const location = useLocation();
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ScrollToTop />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={
            <>
              <Hero />
              <About />
              <Services />
              <Features />
              <Testimonials />
              <Team />
              <Contact />
            </>
          } />
          <Route path="/about" element={<PageTransition><AboutPage /></PageTransition>} />
          <Route path="/services/data-engineering" element={<PageTransition><DataEngineeringPage /></PageTransition>} />
          <Route path="/services/ai-ml" element={<PageTransition><AIMLPage /></PageTransition>} />
          <Route path="/ai-in-action" element={<PageTransition><SeeAIInAction /></PageTransition>} />
          <Route path="/services/business-intelligence" element={<PageTransition><BusinessIntelligencePage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
      <Footer />
      <Chatbot />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
