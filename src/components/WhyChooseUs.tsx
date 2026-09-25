import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, Users, Tag, MapPin } from 'lucide-react';

const reasons = [
  {
    title: "Wide Selection",
    description: "Books and stationery for every need.",
    icon: <CheckCircle2 size={28} />,
  },
  {
    title: "Student Friendly",
    description: "Everything students need under one roof.",
    icon: <Heart size={28} />,
  },
  {
    title: "Personal Service",
    description: "Friendly assistance from people who know books.",
    icon: <Users size={28} />,
  },
  {
    title: "Affordable Prices",
    description: "Competitive pricing for everyday essentials.",
    icon: <Tag size={28} />,
  },
  {
    title: "Local & Trusted",
    description: "Serving the local community with pride.",
    icon: <MapPin size={28} />,
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-laxmi-saffron/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-laxmi-maroon/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-laxmi-dark mb-4"
          >
            Why Customers Choose <span className="text-laxmi-maroon">Laxmi Book Store</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-laxmi-saffron/50 transition-colors group flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 bg-laxmi-beige rounded-full flex items-center justify-center text-laxmi-maroon mb-4 group-hover:scale-110 group-hover:bg-laxmi-maroon group-hover:text-white transition-all duration-300">
                {reason.icon}
              </div>
              <h3 className="font-bold text-lg text-laxmi-dark mb-2">{reason.title}</h3>
              <p className="text-gray-600 text-sm">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
