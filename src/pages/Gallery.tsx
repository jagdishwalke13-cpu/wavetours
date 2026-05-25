import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const images = [
  'https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=1200&auto=format&fit=crop', // Manali
  'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop', // Kerala
  'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop', // Kashmir
  'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200&auto=format&fit=crop', // generic travel
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop', // mountain
  'https://images.unsplash.com/photo-1506461883276-594c397e4118?q=80&w=1200&auto=format&fit=crop', // nature
];

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="bg-pearl-white min-h-screen pb-24 relative">
      <div className="bg-white border-b border-gray-100 pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            Travel Gallery
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto"
          >
            Glimpses of the breathtaking destinations waiting for you. Get inspired for your next adventure.
          </motion.p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16">
        {/* Responsive Grid Layout mimicking Masonry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {images.map((img, i) => (
             <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 ${i % 4 === 0 || i % 4 === 3 ? 'row-span-2' : 'row-span-1'}`}
                onClick={() => setSelectedIndex(i)}
             >
                <img 
                   src={img} 
                   alt={`Gallery image ${i + 1}`} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors z-10 flex items-center justify-center">
                   <span className="text-white opacity-0 group-hover:opacity-100 font-medium text-lg transition-all duration-300 translate-y-4 group-hover:translate-y-0 transform">
                      View full image
                   </span>
                </div>
             </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={() => setSelectedIndex(null)}
          >
             <button 
                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 bg-white/10 hover:bg-white/20 rounded-full cursor-pointer backdrop-blur-sm z-50"
                onClick={() => setSelectedIndex(null)}
             >
                <X size={24} />
             </button>

             <button 
                className="absolute left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3 bg-white/10 hover:bg-white/20 rounded-full cursor-pointer backdrop-blur-sm z-50 hidden md:block"
                onClick={prevImage}
             >
                <ChevronLeft size={32} />
             </button>

             <motion.img 
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                src={images[selectedIndex]} 
                alt="Enlarged gallery image" 
                className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl relative z-40"
                onClick={(e) => e.stopPropagation()} /* prevent closing when clicking image */
             />

             <button 
                className="absolute right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors p-3 bg-white/10 hover:bg-white/20 rounded-full cursor-pointer backdrop-blur-sm z-50 hidden md:block"
                onClick={nextImage}
             >
                <ChevronRight size={32} />
             </button>
             
             {/* Mobile Navigation Area (bottom) */}
             <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-6 md:hidden z-50">
                <button 
                  className="text-white p-3 bg-white/10 rounded-full backdrop-blur-sm"
                  onClick={prevImage}
                >
                   <ChevronLeft size={24} />
                </button>
                <button 
                  className="text-white p-3 bg-white/10 rounded-full backdrop-blur-sm"
                  onClick={nextImage}
                >
                   <ChevronRight size={24} />
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
