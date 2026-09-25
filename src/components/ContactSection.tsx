import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    inquiry: '',
    message: ''
  });
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(formData.name && formData.contact) {
      setShowToast(true);
      setFormData({ name: '', contact: '', inquiry: '', message: '' });
      setTimeout(() => setShowToast(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 bg-laxmi-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-laxmi-dark mb-4"
          >
            Looking for a Book?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Drop by Laxmi Book Store and let us help you find it.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-3xl overflow-hidden shadow-premium">
          
          {/* Left: Contact Info */}
          <div className="bg-laxmi-maroon text-white p-10 md:p-12 relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white opacity-5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-laxmi-gold opacity-10 rounded-full blur-xl"></div>
            
            <h3 className="text-2xl font-serif font-bold mb-8 relative z-10">Store Information</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <MapPin size={24} className="text-laxmi-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Address</h4>
                  <p className="text-white/80 leading-relaxed text-balance">
                    Your Store Address, Jaipur, Rajasthan
                    <br/>
                    (Demo Placeholder Address)
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Phone size={24} className="text-laxmi-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone</h4>
                  <p className="text-white/80">+91 XXXXX XXXXX</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Clock size={24} className="text-laxmi-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-white/80">
                    Mon – Sat: 9:00 AM – 8:30 PM<br/>
                    Sunday: 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4 relative z-10">
              <a href="#" className="bg-white text-laxmi-maroon hover:bg-laxmi-beige px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-colors">
                Get Directions
              </a>
              <a href="#" className="border-2 border-white/30 hover:bg-white/10 text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 transition-colors">
                Call Store
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="p-10 md:p-12">
            <h3 className="text-2xl font-serif font-bold text-laxmi-dark mb-2">Send an Enquiry</h3>
            <p className="text-gray-500 mb-8">We will get back to you with availability.</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-laxmi-maroon/50 focus:border-laxmi-maroon transition-all bg-gray-50 hover:bg-white"
                  placeholder="Your full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone / Email *</label>
                <input 
                  type="text" 
                  required
                  value={formData.contact}
                  onChange={e => setFormData({...formData, contact: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-laxmi-maroon/50 focus:border-laxmi-maroon transition-all bg-gray-50 hover:bg-white"
                  placeholder="How can we reach you?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">What are you looking for?</label>
                <input 
                  type="text" 
                  value={formData.inquiry}
                  onChange={e => setFormData({...formData, inquiry: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-laxmi-maroon/50 focus:border-laxmi-maroon transition-all bg-gray-50 hover:bg-white"
                  placeholder="e.g. NCERT Class 10 Books"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-laxmi-maroon/50 focus:border-laxmi-maroon transition-all bg-gray-50 hover:bg-white resize-none"
                  placeholder="Any specific edition or author?"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                className="w-full bg-laxmi-dark hover:bg-laxmi-maroon text-white font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Send Enquiry <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 bg-white px-6 py-4 rounded-full shadow-2xl border border-green-100 flex items-center gap-3"
          >
            <div className="bg-green-100 text-green-600 p-1 rounded-full">
              <CheckCircle2 size={24} />
            </div>
            <p className="font-medium text-gray-800">
              Thanks! Your enquiry has been recorded for this demo.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default ContactSection;
