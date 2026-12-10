import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Books', href: '#books' },
  { name: 'Categories', href: '#categories' },
  { name: 'About', href: '#about' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? 'border-b border-laxmi-beige/80 bg-laxmi-cream/95 py-3 shadow-[0_8px_30px_rgba(58,43,36,0.08)] backdrop-blur-xl'
          : 'bg-gradient-to-b from-laxmi-cream/95 to-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3" aria-label="Laxmi Book Store home">
            <div className="rounded-xl bg-laxmi-maroon p-2.5 text-laxmi-gold shadow-md">
              <BookOpen size={23} />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold leading-tight text-laxmi-maroon sm:text-xl">
                LAXMI BOOK STORE
              </span>
              <span className="font-sans text-xs font-semibold leading-tight text-laxmi-red sm:text-sm">
                लक्ष्मी बुक स्टोर
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-semibold text-laxmi-dark/80 transition-colors hover:text-laxmi-maroon"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-full bg-laxmi-maroon px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-laxmi-red hover:shadow-lg"
            >
              Visit Store
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="rounded-xl p-2 text-laxmi-maroon md:hidden"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden bg-laxmi-cream md:hidden"
          >
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
              <div className="divide-y divide-laxmi-beige">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-4 text-lg font-bold text-laxmi-dark transition-colors hover:text-laxmi-maroon"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-5 block rounded-xl bg-laxmi-maroon px-6 py-4 text-center font-bold text-white"
              >
                Visit Store
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
