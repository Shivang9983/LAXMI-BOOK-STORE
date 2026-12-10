import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import FeaturedBooks from './components/FeaturedBooks';
import WhyChooseUs from './components/WhyChooseUs';
import AboutStore from './components/AboutStore';
import StoreGallery from './components/StoreGallery';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowWhatsApp(true), 700);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-laxmi-cream font-sans text-laxmi-dark selection:bg-laxmi-maroon selection:text-white">
      <Navbar />

      <main>
        <Hero />
        <CategorySection />
        <FeaturedBooks />
        <WhyChooseUs />
        <AboutStore />
        <StoreGallery />
        <Testimonials />
        <ContactSection />
      </main>

      <Footer />

      <AnimatePresence>
        {showWhatsApp && (
          <motion.a
            initial={{ opacity: 0, scale: 0, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            href="https://wa.me/?text=Hello%20Laxmi%20Book%20Store,%20I%20need%20help%20finding%20a%20book."
            target="_blank"
            rel="noreferrer"
            className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_35px_rgba(37,211,102,0.38)] transition-shadow hover:shadow-[0_16px_40px_rgba(37,211,102,0.48)] sm:bottom-7 sm:right-7"
            aria-label="Chat with Laxmi Book Store on WhatsApp"
            title="Chat on WhatsApp"
          >
            <MessageCircle size={29} strokeWidth={2.2} />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
