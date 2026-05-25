import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, MapPin, Check, X, ChevronDown, ChevronUp, Download, MessageCircle, AlertCircle, FileText } from 'lucide-react';
import { PreBookingModal } from '../components/PreBookingModal';

const packageData = {
  'manali-magic': {
    title: 'Manali Magic',
    duration: '4 Days / 3 Nights',
    price: '₹8,799',
    numericPrice: 8799,
    image: 'https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=2000&auto=format&fit=crop',
    overview: 'Experience the exhilarating heights of Manali. Nestled in the mountains of the Indian state of Himachal Pradesh, Manali is a high-altitude Himalayan resort town. Set on the Beas River, it is a gateway for skiing in the Solang Valley and trekking in Parvati Valley.',
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Manali & Local Sightseeing',
        desc: 'Arrive in Manali, check-in to your 4-star luxury hotel. After a brief rest, head out to explore the Hadimba Temple, Vashisht Hot Springs, and enjoy a stroll on the Mall Road in the evening.',
      },
      {
        day: 'Day 2',
        title: 'Solang Valley Adventure',
        desc: 'After a hearty breakfast, proceed to Solang Valley. Enjoy breathtaking views of the glaciers and snow-capped mountains. Engage in activities like paragliding, zorbing, and skiing (subject to weather).',
      },
      {
        day: 'Day 3',
        title: 'Rohtang Pass Excursion (Optional)',
        desc: 'Leave early for a spectacular drive to Rohtang Pass (subject to permit availability). Spend the day playing in the snow and taking in the panoramic Himalayan views.',
      },
      {
        day: 'Day 4',
        title: 'Departure',
        desc: 'Enjoy a leisurely breakfast. Conclude your tour with beautiful memories and depart for your onward journey.',
      }
    ],
    inclusions: [
      'Premium Hotel Stays (4-star)',
      'Flight/Train travel logistics',
      'AC Cabs for local sightseeing',
      'Meals (Breakfast & Dinner)',
      'Welcome drinks on arrival'
    ],
    exclusions: [
      'Personal expenses & shopping',
      'Entry fees to monuments',
      'Adventure activity charges',
      'Lunch',
      'Travel Insurance'
    ]
  },
  'gods-own-kerala': {
    title: "God's Own Kerala",
    duration: '5 Days / 4 Nights',
    price: '₹14,500',
    numericPrice: 14500,
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2000&auto=format&fit=crop',
    overview: 'Kerala, known as God\'s Own Country, is a destination like no other. Experience the tranquil backwaters, majestic hill stations, and rich culture.',
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Kochi & Transfer to Munnar', desc: 'Arrive at Kochi airport, transfer to the beautiful hill station of Munnar. Check-in to your luxury resort.' },
      { day: 'Day 2', title: 'Munnar Sightseeing', desc: 'Explore the vast tea plantations, Mattupetty Dam, Echo Point, and the Eravikulam National Park.' },
      { day: 'Day 3', title: 'Transfer to Thekkady', desc: 'Drive to Thekkady. Enjoy a thrilling boat ride on the Periyar Lake and an evening cultural show.' },
      { day: 'Day 4', title: 'Houseboat Stay in Alleppey', desc: 'Experience the iconic Kerala backwaters with an overnight stay in a traditional premium houseboat.' },
      { day: 'Day 5', title: 'Departure from Kochi', desc: 'Disembark from the houseboat and transfer back to Kochi for departure.' }
    ],
    inclusions: [
      'Premium Hotel & Houseboat Stays',
      'Exclusive AC Cabs for sightseeing',
      'Meals (All meals on Houseboat)',
      'Periyar Lake boating tickets'
    ],
    exclusions: [
      'Flight tickets',
      'Personal expenses',
      'Camera fees at monuments',
      'Any optional activities'
    ]
  },
  'paradise-kashmir': {
    title: 'Paradise Kashmir',
    duration: '6 Days / 5 Nights',
    price: '₹18,999',
    numericPrice: 18999,
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=2000&auto=format&fit=crop',
    overview: 'Discover the "Paradise on Earth". Stunning valleys, serene lakes, and snow-clad mountains await you in Kashmir.',
    itinerary: [
       { day: 'Day 1', title: 'Arrival in Srinagar', desc: 'Arrive in Srinagar. Experience a Shikara ride on Dal Lake and relax in your premium houseboat.' },
       { day: 'Day 2', title: 'Sonamarg Day Trip', desc: 'Drive to the "Meadow of Gold". Enjoy the scenic beauty of the Sindh Valley and glaciers.' },
       { day: 'Day 3', title: 'Gulmarg Excursion', desc: 'Visit Gulmarg, known for its world-class ski slopes. Enjoy the famous Gondola ride up to Apharwat peak.' },
       { day: 'Day 4', title: 'Proceed to Pahalgam', desc: 'Drive to the "Valley of Shepherds" through saffron fields and pine forests.' },
       { day: 'Day 5', title: 'Explore Pahalgam', desc: 'Explore Aru Valley, Betaab Valley, and Chandanwari. Return to Srinagar for the night.' },
       { day: 'Day 6', title: 'Departure', desc: 'After breakfast, transfer to Srinagar airport for your flight back home.' }
    ],
    inclusions: [
      'Premium Hotel & Houseboat Stays',
      '1 Hour Shikara Ride',
      'Airport transfers',
      'Meals (Breakfast & Dinner)',
      'AC Cabs for sightseeing'
    ],
    exclusions: [
      'Flight tickets',
      'Gondola ride tickets',
      'Chandanwari/Aru local taxi in Pahalgam',
      'Personal expenses'
    ]
  }
};

export function PackageDetail() {
  const { id } = useParams<{ id: string }>();
  const pkgInfo = id && packageData[id as keyof typeof packageData] ? packageData[id as keyof typeof packageData] : packageData['manali-magic'];
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isPreBookingOpen, setIsPreBookingOpen] = useState(false);

  return (
    <div className="bg-pearl-white min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] min-h-[400px] w-full -mt-24">
        <img 
          src={pkgInfo.image} 
          alt={pkgInfo.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
        
        <div className="absolute bottom-0 left-0 right-0 p-6 pb-12">
          <div className="max-w-7xl mx-auto flex flex-col">
            <nav className="text-white/80 text-sm mb-4 font-medium flex items-center gap-2">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/packages" className="hover:text-white transition-colors">Packages</Link>
              <span>/</span>
              <span className="text-white">{pkgInfo.title.split(',')[0]}</span>
            </nav>
            <div className="inline-flex items-center gap-2 text-white/90 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold mb-4 w-fit border border-white/20">
              <Clock size={16} />
              {pkgInfo.duration}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-md">
              {pkgInfo.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-12 relative">
          
          {/* Main Content (Left Column - 70%) */}
          <div className="w-full lg:w-[70%]">
            
            {/* Overview Section */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Tour Overview</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                {pkgInfo.overview}
              </p>
            </section>

            {/* Day-by-Day Itinerary Section */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-10">
              <div className="flex items-center gap-3 mb-8">
                <FileText className="text-primary" size={28} />
                <h2 className="text-2xl font-bold text-gray-900">Day-by-Day Itinerary</h2>
              </div>
              
              <div className="space-y-0 pl-2">
                {pkgInfo.itinerary.map((item, index) => (
                  <div key={index} className="relative pl-8 pb-10 last:pb-2">
                    {/* Timeline vertical line */}
                    {index !== pkgInfo.itinerary.length - 1 && (
                      <div className="absolute left-[7px] top-6 bottom-0 w-[2px] bg-red-100"></div>
                    )}
                    
                    {/* Timeline dot */}
                    <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-white border-4 border-primary z-10 shadow-sm"></div>
                    
                    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 group hover:border-red-200 hover:shadow-md transition-all">
                      <div className="inline-block px-3 py-1 bg-red-100 text-primary text-xs font-bold rounded-lg mb-3">
                        {item.day}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">What's Included & Excluded</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="bg-green-50/50 rounded-2xl p-6 border border-green-100">
                  <h3 className="text-lg font-bold text-green-800 mb-6 flex items-center gap-2">
                    <Check className="text-green-600" />
                    Included
                  </h3>
                  <ul className="space-y-4">
                    {pkgInfo.inclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <Check size={18} className="text-green-500 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-red-50/50 rounded-2xl p-6 border border-red-100">
                  <h3 className="text-lg font-bold text-red-800 mb-6 flex items-center gap-2">
                    <X className="text-red-500" />
                    Excluded
                  </h3>
                  <ul className="space-y-4">
                    {pkgInfo.exclusions.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <X size={18} className="text-red-400 shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </section>

            {/* Policies Accordion */}
            <section className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-10">
               <button 
                 onClick={() => setIsPoliciesOpen(!isPoliciesOpen)}
                 className="w-full flex items-center justify-between p-8 text-left focus:outline-none cursor-pointer hover:bg-gray-50 transition-colors"
               >
                  <div className="flex items-center gap-3">
                     <AlertCircle className="text-gray-400" size={24} />
                     <h2 className="text-2xl font-bold text-gray-900">Cancellation & Refund Policy</h2>
                  </div>
                  {isPoliciesOpen ? <ChevronUp size={24} className="text-gray-500" /> : <ChevronDown size={24} className="text-gray-500" />}
               </button>
               
               {isPoliciesOpen && (
                 <div className="px-8 pb-8 text-gray-600 border-t border-gray-100 pt-6">
                    <ul className="list-disc pl-5 space-y-3 leading-relaxed">
                       <li>Cancellations made 30 days or more before the departure date will incur a 10% cancellation fee.</li>
                       <li>Cancellations made between 15 and 29 days before departure will incur a 30% cancellation fee.</li>
                       <li>Cancellations made between 7 and 14 days before departure will incur a 50% cancellation fee.</li>
                       <li>No refunds will be provided for cancellations made less than 7 days before departure or in case of a no-show.</li>
                       <li>Refunds (if applicable) will be processed within 10-15 business days to the original mode of payment.</li>
                    </ul>
                 </div>
               )}
            </section>

          </div>

          {/* Sticky Booking Card (Right Column - 30%) */}
          <div className="w-full lg:w-[30%] relative">
             <div className="sticky top-28 bg-white rounded-[2rem] p-8 shadow-2xl border border-gray-100 z-10">
                <div className="mb-8">
                   <p className="text-gray-500 font-medium mb-1 text-sm uppercase tracking-wider">Per Person</p>
                   <div className="text-4xl font-bold text-gray-900">
                     {pkgInfo.price}
                   </div>
                   <p className="text-sm text-gray-400 mt-2">inclusive of all taxes & fees</p>
                </div>

                <div className="space-y-4">
                   <button 
                     onClick={() => setIsPreBookingOpen(true)}
                     className="w-full bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 rounded-xl shadow-[0_4px_20px_-5px_rgba(220,20,60,0.4)] hover:shadow-[0_8px_25px_-5px_rgba(220,20,60,0.6)] transition-all hover:-translate-y-1 cursor-pointer"
                   >
                     Book Now
                   </button>
                   
                   <button className="w-full bg-white border-2 border-red-100 text-primary hover:bg-red-50 font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm">
                     <Download size={20} />
                     Download Itinerary (PDF)
                   </button>
                </div>
                
                <div className="mt-8 pt-6 border-t border-gray-100">
                   <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 text-gray-600 hover:text-[#25D366] transition-colors font-medium">
                      Need Help? <MessageCircle size={20} className="text-[#25D366]" /> Chat on WhatsApp
                   </a>
                </div>
             </div>
          </div>

        </div>
      </div>

      <PreBookingModal 
        isOpen={isPreBookingOpen}
        onClose={() => setIsPreBookingOpen(false)}
        packageId={id || 'manali-magic'}
        packageTitle={pkgInfo.title}
        packagePrice={pkgInfo.price}
        numericPrice={pkgInfo.numericPrice}
      />
    </div>
  );
}
