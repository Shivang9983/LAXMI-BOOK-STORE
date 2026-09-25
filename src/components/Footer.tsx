import React from 'react';
import { BookOpen, MessageCircle, ArrowUp, Link2 } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-laxmi-dark text-laxmi-beige pt-20 pb-8 relative overflow-hidden">
      <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-laxmi-maroon via-laxmi-gold to-laxmi-maroon"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/10 p-2 rounded-lg text-laxmi-gold">
                <BookOpen size={28} />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl leading-tight text-white">
                  LAXMI BOOK STORE
                </span>
                <span className="font-sans font-medium text-sm text-laxmi-gold leading-tight">
                  लक्ष्मी बुक स्टोर
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted local destination for school books, college textbooks, competitive exam materials, and complete stationery. Serving the community with care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-laxmi-maroon hover:text-white transition-colors">
                <Link2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-laxmi-maroon hover:text-white transition-colors">
                <Link2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-laxmi-maroon hover:text-white transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Home</a></li>
              <li><a href="#books" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Popular Books</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Browse Categories</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">About Us</a></li>
              <li><a href="#gallery" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Store Gallery</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Contact Us</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">Top Categories</h4>
            <ul className="space-y-3">
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">School Books (CBSE/State)</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">College Textbooks</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Competitive Exams</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Stationery & Art Supplies</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Registers & Notebooks</a></li>
              <li><a href="#categories" className="text-gray-400 hover:text-laxmi-gold transition-colors text-sm">Children's Books</a></li>
            </ul>
          </div>

          {/* Store Info */}
          <div>
            <h4 className="font-serif font-bold text-lg text-white mb-6">Store Info</h4>
            <ul className="space-y-4">
              <li className="text-sm">
                <span className="block text-gray-400 mb-1">Address:</span>
                <span className="text-gray-300">Your Store Address, Jaipur, Rajasthan</span>
              </li>
              <li className="text-sm">
                <span className="block text-gray-400 mb-1">Phone:</span>
                <span className="text-gray-300">+91 XXXXX XXXXX</span>
              </li>
              <li className="text-sm">
                <span className="block text-gray-400 mb-1">Hours:</span>
                <span className="text-gray-300">Mon-Sat: 9:00 AM - 8:30 PM<br/>Sun: 10:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Laxmi Book Store. All rights reserved.<br/>
            <span className="text-xs">Demo Frontend Project</span>
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-laxmi-gold hover:text-laxmi-dark transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
