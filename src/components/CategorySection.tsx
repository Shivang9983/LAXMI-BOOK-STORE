import React from 'react';
import { motion } from 'framer-motion';
import { Book, GraduationCap, PenTool, Edit3, Briefcase, Library, Baby, FileText } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: "School Books",
    description: "NCERT, state board and supplementary books",
    icon: <Book size={32} />,
    count: "1,200+",
    color: "bg-blue-50 text-blue-600 border-blue-200"
  },
  {
    id: 2,
    name: "College Books",
    description: "Textbooks for all major university courses",
    icon: <GraduationCap size={32} />,
    count: "800+",
    color: "bg-purple-50 text-purple-600 border-purple-200"
  },
  {
    id: 3,
    name: "Competitive Exams",
    description: "Preparation material for major competitive exams",
    icon: <Briefcase size={32} />,
    count: "450+",
    color: "bg-red-50 text-red-600 border-red-200"
  },
  {
    id: 4,
    name: "Guides & Reference",
    description: "Study guides, dictionaries, and reference materials",
    icon: <Library size={32} />,
    count: "600+",
    color: "bg-green-50 text-green-600 border-green-200"
  },
  {
    id: 5,
    name: "Stationery",
    description: "Everything from pens to art supplies",
    icon: <PenTool size={32} />,
    count: "2,000+",
    color: "bg-orange-50 text-orange-600 border-orange-200"
  },
  {
    id: 6,
    name: "Notebooks",
    description: "Registers, practical files, and spiral notebooks",
    icon: <Edit3 size={32} />,
    count: "500+",
    color: "bg-teal-50 text-teal-600 border-teal-200"
  },
  {
    id: 7,
    name: "Children's Books",
    description: "Storybooks, coloring books, and early learning",
    icon: <Baby size={32} />,
    count: "350+",
    color: "bg-pink-50 text-pink-600 border-pink-200"
  },
  {
    id: 8,
    name: "General Reading",
    description: "Fiction, non-fiction, and self-help",
    icon: <FileText size={32} />,
    count: "1,500+",
    color: "bg-yellow-50 text-yellow-600 border-yellow-200"
  }
];

const CategorySection: React.FC = () => {
  return (
    <section id="categories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-laxmi-dark mb-4"
          >
            Find What You Need
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Books and essentials for every learner.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-laxmi-cream/30 border border-laxmi-beige rounded-2xl p-6 hover:shadow-xl hover:border-laxmi-saffron/30 transition-all duration-300 cursor-pointer flex flex-col h-full"
            >
              <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${cat.color}`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-laxmi-dark mb-2 group-hover:text-laxmi-maroon transition-colors">{cat.name}</h3>
              <p className="text-gray-600 text-sm mb-4 flex-grow">{cat.description}</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-sm font-medium text-gray-500">{cat.count} Items</span>
                <span className="text-laxmi-maroon font-bold group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
