import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Found all my school books and stationery in one place. Very convenient and the staff is extremely helpful.",
    author: "Rahul S.",
    role: "Student",
    rating: 5
  },
  {
    id: 2,
    quote: "Good collection of reference books. One of my go-to places whenever I need study material for my competitive exams.",
    author: "Priya M.",
    role: "College Student",
    rating: 5
  },
  {
    id: 3,
    quote: "Perfect local store for my kids' school needs. We always buy our start-of-year books and notebooks from here.",
    author: "Amit K.",
    role: "Parent",
    rating: 4
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-20 bg-laxmi-dark text-laxmi-cream relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 right-0 w-full h-full opacity-5" 
           style={{ backgroundImage: 'radial-gradient(#fffdd0 2px, transparent 2px)', backgroundSize: '30px 30px' }}>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        <div className="text-center mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-laxmi-gold mb-4"
          >
            What Our Customers Say
          </motion.h2>
        </div>

        <div className="relative">
          <div className="absolute top-0 left-0 text-laxmi-maroon/50 transform -translate-x-4 -translate-y-4">
            <Quote size={80} />
          </div>

          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 relative z-10 min-h-[300px] flex items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full"
              >
                <div className="flex justify-center gap-1 mb-6 text-laxmi-saffron">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} fill={i < testimonials[currentIndex].rating ? "currentColor" : "none"} />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif leading-relaxed mb-8">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div>
                  <p className="font-bold text-lg text-laxmi-gold">{testimonials[currentIndex].author}</p>
                  <p className="text-sm text-gray-400">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-laxmi-maroon hover:border-laxmi-maroon transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-laxmi-maroon hover:border-laxmi-maroon transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
