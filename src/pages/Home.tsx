import React, { useState } from 'react';
import { MapPin, Calendar, Users, Search, Building, Compass, Plane, Headset, Star, ArrowRight, Quote, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const faqs = [
  {
    question: "What is the best time to visit?",
    answer: "The best time to visit depends on your chosen destination. For cooler climates like Manali and Kashmir, summer (May to June) or winter (December to February) for snow are ideal. For tropical areas like Kerala, September to March offers the best weather."
  },
  {
    question: "Are custom itineraries available?",
    answer: "Absolutely. We specialize in curating personalized luxury travel experiences. You can consult with our travel concierges to tailor any package to your exact preferences, from accommodations to day-to-day activities."
  },
  {
    question: "What is included in the tour packages?",
    answer: "Our premium packages typically include luxury accommodations, daily breakfast, private airport transfers, and guided sightseeing tours. Specific inclusions vary by package, so please check the detailed itinerary for exact offerings."
  },
  {
    question: "Do you offer 24/7 support during trips?",
    answer: "Yes, we provide 24/7 dedicated support for all our travelers. Whatever you need, daytime or midnight, our concierge team is just a call or message away."
  }
];

const packages = [
  {
    id: 'manali-magic',
    title: 'Manali Magic',
    duration: '3 Nights / 4 Days',
    price: '₹8,799',
    image: 'https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'gods-own-kerala',
    title: "God's Own Kerala",
    duration: '4 Nights / 5 Days',
    price: '₹14,500',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'paradise-kashmir',
    title: 'Paradise Kashmir',
    duration: '5 Nights / 6 Days',
    price: '₹18,999',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=800&auto=format&fit=crop',
  },
];

const features = [
  {
    icon: <Building size={32} strokeWidth={1.5} />,
    title: 'Luxury Accommodations',
    description: 'Handpicked, premium stays for a comfortable and relaxing journey.',
  },
  {
    icon: <Compass size={32} strokeWidth={1.5} />,
    title: 'Expert Local Guides',
    description: 'Local expertise ensuring a truly immersive and authentic experience.',
  },
  {
    icon: <Plane size={32} strokeWidth={1.5} />,
    title: 'Seamless Transportation',
    description: 'Hassle-free booking, flights, and premium ground logistics.',
  },
  {
    icon: <Headset size={32} strokeWidth={1.5} />,
    title: '24/7 Support',
    description: 'Always-available dedicated assistance for absolute peace of mind.',
  },
];

const bentoDestinations = [
  { title: 'Himalayan Escapes', image: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1200&auto=format&fit=crop', className: 'md:col-span-2 md:row-span-2' },
  { title: 'Tropical Beaches', image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800&auto=format&fit=crop', className: 'md:col-span-1 md:row-span-1' },
  { title: 'Cultural Heritage', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop', className: 'md:col-span-1 md:row-span-1' },
  { title: 'Desert Safaris', image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=1200&auto=format&fit=crop', className: 'md:col-span-2 md:row-span-1' },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1506461883276-594c397e4118?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=600&auto=format&fit=crop',
];

export function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col w-full bg-[#F8FAFC]">
      {/* 1. Cinematic Hero Area & Advanced Search */}
      <section className="relative h-screen min-h-[700px] flex flex-col justify-center items-center text-center -mt-24">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop"
            alt="Breath-taking mountains"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl px-6 w-full -mt-20">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight drop-shadow-xl mb-6"
          >
            Your Journey to the <span className="text-[#E11D48] italic">Extraordinary.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 font-medium drop-shadow-md max-w-3xl mx-auto"
          >
            Explore Manali, Kerala, Kashmir, and beyond with seamless luxury.
          </motion.p>
        </div>

        {/* Floating Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="absolute bottom-0 translate-y-1/2 z-20 w-[95%] max-w-6xl mx-auto"
        >
          <div className="bg-white/20 backdrop-blur-xl border border-white/30 p-2 md:p-3 rounded-3xl shadow-2xl">
            <div className="bg-white rounded-[1.5rem] p-4 md:p-3 flex flex-col md:flex-row items-center gap-4 divide-y md:divide-y-0 md:divide-x divide-gray-100 shadow-inner">
              
              <div className="flex-1 w-full px-4 py-2 md:py-0 flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-[#E11D48] transition-colors">
                  <MapPin className="text-[#E11D48] group-hover:text-white transition-colors" size={20} />
                </div>
                <div className="flex-1 text-left">
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Destination</label>
                  <input type="text" placeholder="Where are you going?" className="w-full bg-transparent border-none p-0 focus:ring-0 text-[#1E293B] font-semibold placeholder-gray-300 outline-none" />
                </div>
              </div>

              <div className="flex-1 w-full px-4 py-3 md:py-0 flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-[#E11D48] transition-colors">
                  <Calendar className="text-[#E11D48] group-hover:text-white transition-colors" size={20} />
                </div>
                <div className="flex-1 text-left">
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Travel Dates</label>
                  <input type="text" placeholder="Check-in - Check-out" className="w-full bg-transparent border-none p-0 focus:ring-0 text-[#1E293B] font-semibold placeholder-gray-300 outline-none" />
                </div>
              </div>

              <div className="flex-1 w-full px-4 py-3 md:py-0 flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center group-hover:bg-[#E11D48] transition-colors">
                  <Users className="text-[#E11D48] group-hover:text-white transition-colors" size={20} />
                </div>
                <div className="flex-1 text-left">
                  <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Guests</label>
                  <select className="w-full bg-transparent border-none p-0 focus:ring-0 text-[#1E293B] font-semibold outline-none cursor-pointer">
                    <option>2 Adults, 0 Children</option>
                    <option>2 Adults, 1 Child</option>
                    <option>2 Adults, 2 Children</option>
                    <option>Group of 5+</option>
                  </select>
                </div>
              </div>

              <div className="w-full md:w-auto px-2 pt-4 md:pt-0 pb-1 md:pb-0">
                <button className="w-full h-14 md:h-16 md:px-10 bg-[#E11D48] hover:bg-rose-700 text-white rounded-[1.25rem] flex items-center justify-center gap-2 font-bold transition-all shadow-[0_4px_20px_-5px_rgba(225,29,72,0.5)] hover:shadow-[0_8px_25px_-5px_rgba(225,29,72,0.7)] hover:-translate-y-0.5 cursor-pointer text-lg tracking-wide">
                  <Search size={22} />
                  <span>Search Tours</span>
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* Spacer for floating search bar */}
      <div className="h-40 md:h-24 bg-white"></div>

      {/* 2. 'Why Choose Wave Tours' (Trust Signals) */}
      <section className="py-24 bg-white px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
          >
            {features.map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 bg-white border border-gray-100 shadow-sm text-[#E11D48] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#E11D48] group-hover:text-white transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1E293B] mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed font-medium">{feature.description}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. The Core Packages */}
      <section className="py-24 bg-[#F8FAFC] px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
             <div>
                <motion.h2 
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4 tracking-tight"
                >
                   Featured Packages
                </motion.h2>
                <p className="text-xl text-gray-500">Discover our most sought-after signature itineraries.</p>
             </div>
             <Link to="/packages" className="inline-flex items-center gap-2 text-[#E11D48] font-bold hover:gap-3 transition-all shrink-0">
                View All Packages <ArrowRight size={20} />
             </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {packages.map((pkg, i) => (
              <motion.div 
                key={pkg.id} 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/90 via-[#1E293B]/20 to-transparent"></div>
                  
                  {/* Content over image */}
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-block bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-full border border-white/30 mb-4 shadow-sm uppercase tracking-wider">
                      {pkg.duration}
                    </span>
                    <h3 className="text-3xl font-bold text-white mb-2">{pkg.title}</h3>
                    <p className="text-white/90 text-lg font-medium">Starting <span className="font-bold text-xl">{pkg.price}</span></p>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <Link 
                     to={`/packages/${pkg.id}`}
                     className="w-full flex items-center justify-center py-4 rounded-xl border-2 border-gray-100 text-[#1E293B] font-bold group-hover:bg-[#E11D48] group-hover:border-[#E11D48] group-hover:text-white transition-all duration-300"
                  >
                    Explore Package
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Popular Destinations (Bento Grid) */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4 tracking-tight">Vibes & Destinations</h2>
             <p className="text-xl text-gray-500 max-w-2xl mx-auto">Find the perfect backdrop for your next story.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 md:auto-rows-[300px] gap-6">
             {bentoDestinations.map((dest, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.95 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ delay: i * 0.1, duration: 0.6 }}
                   className={`relative rounded-[2rem] overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all ${dest.className}`}
                >
                   <img src={dest.image} alt={dest.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B]/90 via-[#1E293B]/20 to-transparent transition-opacity group-hover:opacity-80"></div>
                   <div className="absolute bottom-8 left-8 right-8">
                      <h3 className="text-2xl md:text-3xl font-bold text-white transition-transform transform group-hover:-translate-y-2">{dest.title}</h3>
                   </div>
                </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* 5. Gallery Glimpse & Social Proof */}
      <section className="py-24 bg-[#1E293B] px-6 relative overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16 relative z-10">
               <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">Moments Unforgettable</h2>
               <p className="text-xl text-gray-400">Through the lens of our travelers.</p>
            </div>

            {/* Masonry Backdrop */}
            <div className="columns-2 md:columns-3 gap-4 mb-20 opacity-30 select-none pointer-events-none">
               {galleryImages.map((img, i) => (
                  <div key={i} className="mb-4 rounded-xl overflow-hidden">
                     <img src={img} alt="" className="w-full h-auto" />
                  </div>
               ))}
            </div>

            {/* Testimonial Overlay */}
            <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-6">
               <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="bg-white/10 backdrop-blur-2xl border border-white/20 p-10 md:p-14 rounded-[3rem] max-w-4xl text-center shadow-2xl pointer-events-auto relative"
               >
                  <Quote className="text-[#E11D48] absolute top-8 left-8 rotate-180 opacity-40 mix-blend-screen" size={64} />
                  <div className="flex justify-center gap-1 mb-6">
                     {[1,2,3,4,5].map(s => <Star key={s} className="fill-yellow-400 text-yellow-400" size={24} />)}
                  </div>
                  <h3 className="text-2xl md:text-4xl font-bold text-white leading-snug mb-8 relative z-10">
                     "Unforgettable experience in Manali! The seamless booking process and absolute luxury stay were beyond perfect. Wave Tours exceeded every expectation."
                  </h3>
                  <div className="flex items-center justify-center gap-4">
                     <div className="w-14 h-14 rounded-full bg-gray-300 overflow-hidden border-2 border-white">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" alt="User" />
                     </div>
                     <div className="text-left flex flex-col">
                        <span className="font-bold text-white text-lg">Priya Sharma</span>
                        <span className="text-[#E11D48] font-medium text-sm">Traveled to Manali</span>
                     </div>
                  </div>
               </motion.div>
            </div>
         </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section className="py-24 bg-[#F8FAFC] px-6 border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-center mb-16"
          >
             <h2 className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-4 tracking-tight">Frequently Asked Questions</h2>
             <p className="text-xl text-gray-500">Everything you need to know about traveling with Wave Tours.</p>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="font-bold text-[#1E293B] text-lg">{faq.question}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${activeFaq === index ? 'bg-red-50 text-[#E11D48]' : 'bg-gray-50 text-gray-400'}`}>
                    <ChevronDown className={`transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`} size={20} />
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-2">
                        <p className="text-gray-500 leading-relaxed font-medium">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter CTA */}
      <section className="py-32 px-6 bg-white relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="bg-gray-50 rounded-[3rem] p-12 md:p-20 shadow-xl border border-gray-100"
          >
             <h2 className="text-4xl md:text-5xl font-bold text-[#1E293B] mb-6 tracking-tight">Ready for your next adventure?</h2>
             <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
                Join our private newsletter and receive exclusive access to our newest luxury itineraries.
             </p>
             <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto" onSubmit={e => e.preventDefault()}>
                <input 
                   type="email" 
                   placeholder="Enter your email address" 
                   className="flex-1 bg-white border border-gray-200 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#E11D48] focus:border-transparent text-lg text-[#1E293B] shadow-sm"
                   required
                />
                <button type="submit" className="bg-[#E11D48] hover:bg-rose-700 text-white font-bold py-4 px-10 rounded-2xl shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer text-lg shrink-0">
                   Subscribe
                </button>
             </form>
          </motion.div>
        </div>
      </section>

    </div>
  );
}

