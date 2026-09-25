import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

// Components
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate short loading screen
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-laxmi-cream font-sans text-laxmi-dark overflow-x-hidden selection:bg-laxmi-maroon selection:text-white">
      
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[200] bg-laxmi-cream flex flex-col items-center justify-center"
          >
            <div className="w-16 h-16 border-4 border-laxmi-beige border-t-laxmi-maroon rounded-full animate-spin mb-4"></div>
            <h1 className="font-serif font-bold text-2xl text-laxmi-maroon tracking-wider">LAXMI BOOK STORE</h1>
          </motion.div>
        )}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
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

          {/* Floating WhatsApp Button */}
          <motion.a
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            href="#"
            className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-premium hover:shadow-2xl transition-all"
            title="Chat on WhatsApp"
          >
            <MessageCircle size={28} />
          </motion.a>
        </motion.div>
      )}
    </div>
  );
}

export default App;
