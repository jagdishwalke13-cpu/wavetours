import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Star, Clock } from 'lucide-react';

const packages = [
  {
    id: 'manali-magic',
    title: 'Manali Magic',
    price: 8799,
    formattedPrice: '₹8,799',
    duration: '4 Days / 3 Nights',
    image: 'https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=1200&auto=format&fit=crop',
    rating: 4.8,
    reviews: 124,
    description: 'Experience the magic of Manali with breathtaking mountain views, serene valleys, and thrilling adventures.',
    tag: 'Best Seller',
  },
  {
    id: 'gods-own-kerala',
    title: "God's Own Kerala",
    price: 14500,
    formattedPrice: '₹14,500',
    duration: '5 Days / 4 Nights',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop',
    rating: 4.9,
    reviews: 89,
    description: 'Sail through the serene backwaters, chill at the pristine beaches, and explore the lush green tea gardens.',
    tag: 'Luxury',
  },
  {
    id: 'paradise-kashmir',
    title: 'Paradise Kashmir',
    price: 18999,
    formattedPrice: '₹18,999',
    duration: '6 Days / 5 Nights',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop',
    rating: 5.0,
    reviews: 210,
    description: 'Discover the paradise on earth with pristine lakes, snow-capped mountains, and beautiful lush valleys.',
    tag: 'Trending',
  },
];

export function Packages() {
  const [filterDestination, setFilterDestination] = useState('All');
  const [filterPrice, setFilterPrice] = useState('Any');

  return (
    <div className="bg-pearl-white min-h-screen pb-24">
      {/* Header Section */}
      <div className="bg-white border-b border-gray-100 pt-16 pb-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">Our Premium Packages</h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">
            Carefully curated experiences designed to provide unparalleled comfort, luxury, and unforgettable adventures.
          </p>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-12 gap-4">
          <div className="flex items-center gap-2 text-gray-700 font-medium px-4">
            <Filter size={20} className="text-primary" />
            <span>Filter By:</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
            <select 
              value={filterDestination}
              onChange={(e) => setFilterDestination(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer flex-1 md:flex-none"
            >
              <option value="All">All Destinations</option>
              <option value="North India">North India</option>
              <option value="South India">South India</option>
            </select>
            <select 
              value={filterPrice}
              onChange={(e) => setFilterPrice(e.target.value)}
              className="bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer flex-1 md:flex-none"
            >
              <option value="Any">Any Price</option>
              <option value="Under 10k">Under ₹10,000</option>
              <option value="10k - 15k">₹10,000 - ₹15,000</option>
              <option value="Above 15k">Above ₹15,000</option>
            </select>
            <select className="bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-2 focus:ring-2 focus:ring-primary focus:border-transparent outline-none cursor-pointer flex-1 md:flex-none">
              <option value="Any">Any Duration</option>
              <option value="3-5">3 to 5 Days</option>
              <option value="6+">6+ Days</option>
            </select>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {packages.map((pkg) => (
             <div key={pkg.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100 flex flex-col hover:-translate-y-2">
                <div className="relative aspect-[4/3] overflow-hidden">
                   <img 
                      src={pkg.image} 
                      alt={pkg.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                   />
                   <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                        {pkg.tag}
                      </span>
                   </div>
                   <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm">
                      <Star size={14} className="text-yellow-500 fill-yellow-500" />
                      <span className="text-xs font-bold text-gray-900">{pkg.rating} <span className="text-gray-500 font-normal">({pkg.reviews})</span></span>
                   </div>
                </div>
                <div className="p-8 flex flex-col flex-1">
                   <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-3">
                      <Clock size={16} />
                      {pkg.duration}
                   </div>
                   <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{pkg.title}</h3>
                   <p className="text-gray-500 mb-6 line-clamp-2 leading-relaxed">{pkg.description}</p>
                   
                   <div className="mt-auto flex items-end justify-between pt-4 border-t border-gray-100">
                      <div>
                        <p className="text-sm font-medium text-gray-400 mb-1">Starting from</p>
                        <span className="text-2xl font-bold text-gray-900">{pkg.formattedPrice} <span className="text-sm font-normal text-gray-500">pp</span></span>
                      </div>
                      <Link 
                        to={`/packages/${pkg.id}`}
                        className="bg-red-50 text-primary hover:bg-primary hover:text-white px-6 py-3 rounded-xl font-bold transition-colors duration-300 shadow-sm"
                      >
                         View Details
                      </Link>
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
