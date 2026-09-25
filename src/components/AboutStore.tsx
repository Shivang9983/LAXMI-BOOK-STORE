import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: "10K+", label: "Books & Items" },
  { value: "15+", label: "Years of Service" },
  { value: "5K+", label: "Happy Customers" },
  { value: "100%", label: "Student Focused" },
];

const AboutStore: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-laxmi-cream/50 relative">
      {/* Top and Bottom Borders */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-laxmi-gold/30 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-laxmi-gold/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
              <img 
                src="/laxmi-book-store.png" 
                alt="Laxmi Book Store Inside" 
                className="w-full h-full object-cover object-center"
              />
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-laxmi-maroon rounded-full flex items-center justify-center p-2 shadow-xl hidden md:flex">
              <div className="w-full h-full border-2 border-dashed border-laxmi-gold rounded-full flex items-center justify-center text-center">
                <p className="text-laxmi-gold font-serif font-bold leading-tight">Since<br/>Demo</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-laxmi-maroon/10 text-laxmi-maroon font-bold text-sm mb-6 uppercase tracking-wider">
              Our Story
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-laxmi-dark mb-6">
              More Than Just a <span className="text-laxmi-maroon">Book Store</span>
            </h2>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              Laxmi Book Store is a neighborhood destination for students, parents, teachers and readers. From school textbooks and exam preparation material to notebooks and everyday stationery, we aim to make your search simple and convenient.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-10">
              We believe in providing personal service and right guidance to every student who walks through our doors.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center md:text-left">
                  <p className="text-3xl font-bold text-laxmi-maroon mb-1">{stat.value}</p>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutStore;
