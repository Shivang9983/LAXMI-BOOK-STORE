import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Book, PenTool, Award } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 rounded-full bg-laxmi-saffron/10 blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 rounded-full bg-laxmi-maroon/10 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-laxmi-gold/20 text-laxmi-maroon font-medium mb-6">
              <Award size={18} />
              <span>YOUR TRUSTED LOCAL BOOKSTORE</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-laxmi-dark leading-tight mb-4">
              Everything You Need,<br />
              <span className="text-laxmi-maroon">All in One Bookstore.</span>
            </h1>
            
            <h2 className="text-xl md:text-2xl font-sans font-medium text-laxmi-red mb-6">
              आपकी पढ़ाई और स्टेशनरी की हर ज़रूरत, एक ही जगह।
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 max-w-xl text-balance">
              School books, guides, notebooks, stationery and more — serving students, parents and readers with care.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#books"
                className="flex items-center gap-2 bg-laxmi-maroon hover:bg-laxmi-red text-white px-8 py-4 rounded-full font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
              >
                Explore Books <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 bg-white border-2 border-laxmi-maroon text-laxmi-maroon hover:bg-laxmi-maroon hover:text-white px-8 py-4 rounded-full font-medium transition-all shadow-sm hover:shadow-md transform hover:-translate-y-1"
              >
                Visit Our Store
              </a>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500 border-4 border-white">
              <img 
                src="/laxmi-book-store.png" 
                alt="Laxmi Book Store Front" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -left-6 top-1/4 bg-white p-4 rounded-xl shadow-lg border-l-4 border-laxmi-saffron hidden md:flex items-center gap-3"
            >
              <div className="bg-laxmi-saffron/20 p-2 rounded-full text-laxmi-saffron">
                <Book size={24} />
              </div>
              <div>
                <p className="font-bold text-laxmi-dark">10,000+</p>
                <p className="text-sm text-gray-500">Books Available</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -right-4 bottom-1/4 bg-white p-4 rounded-xl shadow-lg border-l-4 border-laxmi-red hidden md:flex items-center gap-3 z-10"
            >
              <div className="bg-laxmi-red/20 p-2 rounded-full text-laxmi-red">
                <PenTool size={24} />
              </div>
              <div>
                <p className="font-bold text-laxmi-dark">Complete</p>
                <p className="text-sm text-gray-500">Stationery Set</p>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
