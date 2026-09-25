import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';

const booksData = [
  {
    id: 1,
    title: "NCERT Mathematics Class 10",
    author: "NCERT",
    category: "School",
    price: "₹160",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Official NCERT textbook for Class 10 Mathematics. Latest edition following current CBSE syllabus."
  },
  {
    id: 2,
    title: "Objective General English",
    author: "S.P. Bakshi",
    category: "Competitive",
    price: "₹285",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Comprehensive guide for general English for all competitive examinations."
  },
  {
    id: 3,
    title: "University Physics",
    author: "Young & Freedman",
    category: "College",
    price: "₹850",
    cover: "https://images.unsplash.com/photo-1614113489855-66422ad300a4?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Standard textbook for university level physics courses with modern applications."
  },
  {
    id: 4,
    title: "Panchatantra Stories",
    author: "Vishnu Sharma",
    category: "Children",
    price: "₹120",
    cover: "https://images.unsplash.com/photo-1629196914225-ebdd48834612?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Classic Indian moral stories for children with beautiful illustrations."
  },
  {
    id: 5,
    title: "Quantitative Aptitude",
    author: "R.S. Aggarwal",
    category: "Competitive",
    price: "₹450",
    cover: "https://images.unsplash.com/photo-1592496431122-2349e0fbc666?auto=format&fit=crop&q=80&w=400&h=600",
    description: "The ultimate guide for numerical ability for banking and SSC exams."
  },
  {
    id: 6,
    title: "God of Small Things",
    author: "Arundhati Roy",
    category: "General",
    price: "₹350",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Booker Prize winning novel exploring complex family dynamics in Kerala."
  },
  {
    id: 7,
    title: "NCERT Science Class 10",
    author: "NCERT",
    category: "School",
    price: "₹195",
    cover: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Official textbook for Class 10 Science, covering physics, chemistry, and biology."
  },
  {
    id: 8,
    title: "Organic Chemistry",
    author: "Morrison & Boyd",
    category: "College",
    price: "₹650",
    cover: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=400&h=600",
    description: "Comprehensive textbook on organic chemistry for undergraduate students."
  }
];

const filters = ["All", "School", "College", "Competitive", "Children", "General"];

const FeaturedBooks: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedBook, setSelectedBook] = useState<typeof booksData[0] | null>(null);

  const filteredBooks = activeFilter === "All" 
    ? booksData 
    : booksData.filter(book => book.category === activeFilter);

  return (
    <section id="books" className="py-20 bg-laxmi-cream/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-serif font-bold text-laxmi-dark mb-4"
          >
            Popular Picks
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Some of the books our customers love.
          </motion.p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-laxmi-maroon text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-laxmi-beige border border-gray-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence>
            {filteredBooks.map((book) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={book.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col"
              >
                <div className="relative overflow-hidden aspect-[3/4] bg-gray-100">
                  <img 
                    src={book.cover} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-laxmi-maroon shadow-sm">
                    {book.category}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="font-bold text-lg text-laxmi-dark mb-1 line-clamp-2">{book.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{book.author}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="font-bold text-lg text-laxmi-maroon">{book.price}</span>
                    <button 
                      onClick={() => setSelectedBook(book)}
                      className="text-sm font-medium text-laxmi-red hover:text-laxmi-maroon bg-laxmi-red/10 px-4 py-2 rounded-lg transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Book Modal */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row relative shadow-2xl"
            >
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-4 right-4 z-10 bg-white/50 hover:bg-white p-2 rounded-full backdrop-blur-md transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="md:w-2/5 bg-gray-100">
                <img 
                  src={selectedBook.cover} 
                  alt={selectedBook.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="md:w-3/5 p-8 md:p-12 flex flex-col">
                <div className="mb-2">
                  <span className="bg-laxmi-saffron/20 text-laxmi-saffron px-3 py-1 rounded-full text-sm font-bold">
                    {selectedBook.category}
                  </span>
                </div>
                <h3 className="text-3xl font-serif font-bold text-laxmi-dark mt-4 mb-2">{selectedBook.title}</h3>
                <p className="text-xl text-gray-500 mb-6">By {selectedBook.author}</p>
                
                <p className="text-gray-700 leading-relaxed mb-8 flex-grow">
                  {selectedBook.description}
                </p>
                
                <div className="mt-auto border-t border-gray-100 pt-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-sm text-gray-500">Demo Price</p>
                      <p className="text-3xl font-bold text-laxmi-maroon">{selectedBook.price}</p>
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => {
                      setSelectedBook(null);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-laxmi-maroon hover:bg-laxmi-red text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <ShoppingBag size={20} /> Ask About Availability
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FeaturedBooks;
