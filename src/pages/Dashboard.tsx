import React, { useState } from 'react';
import { User, Calendar, Settings, LogOut, Download, MessageCircle, MapPin, Search, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  const bookings = [
    {
      id: 'BKG-7829',
      package: 'Manali Magic',
      dates: 'Oct 15 - Oct 18, 2026',
      status: 'Confirmed',
      image: 'https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=600&auto=format&fit=crop',
      price: '₹8,799',
    },
    {
      id: 'BKG-5412',
      package: "God's Own Kerala",
      dates: 'Nov 20 - Nov 24, 2026',
      status: 'Pending',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=600&auto=format&fit=crop',
      price: '₹14,500',
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-white border-r border-gray-200 p-6 flex flex-col shrink-0">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-primary font-bold text-xl">
            JD
          </div>
          <div>
            <h2 className="font-bold text-gray-900">John Doe</h2>
            <p className="text-sm text-gray-500">Premium Member</p>
          </div>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'profile' ? 'bg-red-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <User size={20} /> Profile
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'bookings' ? 'bg-red-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <Calendar size={20} /> My Bookings
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-red-50 text-primary font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
          >
            <Settings size={20} /> Settings
          </button>
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-red-50 hover:text-primary transition-all">
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-500 mt-1">Manage your upcoming and past trips</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="Search bookings..." className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm w-64" />
            </div>
            <button className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-600 hover:text-primary transition-colors">
              <Bell size={20} />
            </button>
          </div>
        </header>

        {activeTab === 'bookings' && (
          <div className="space-y-6">
            {bookings.map((booking, index) => (
              <motion.div 
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 relative overflow-hidden"
              >
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
                
                <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden shrink-0">
                  <img src={booking.image} alt={booking.package} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-xs font-semibold tracking-wider text-gray-500 uppercase flex items-center gap-1 mb-2">
                        Booking ID: {booking.id}
                      </span>
                      <h3 className="text-2xl font-bold text-gray-900">{booking.package}</h3>
                    </div>
                    <span className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                      booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 mb-6 font-medium">
                    <Calendar size={18} className="text-primary" />
                    <span>{booking.dates}</span>
                  </div>

                  <div className="mt-auto flex flex-col sm:flex-row items-center gap-4">
                    <button className="w-full sm:w-auto px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                      <Download size={18} />
                      Invoice
                    </button>
                    {booking.status === 'Confirmed' && (
                      <button className="w-full sm:w-auto px-6 py-2.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] rounded-xl font-medium transition-colors flex items-center justify-center gap-2">
                        <MessageCircle size={18} />
                        WhatsApp Support
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
}
