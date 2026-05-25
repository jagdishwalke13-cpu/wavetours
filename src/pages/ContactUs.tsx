import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export function ContactUs() {
  return (
    <div className="bg-pearl-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-gray-100"
          >
             <h1 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h1>
             <p className="text-lg text-gray-500 mb-8">
               Our dedicated luxury travel concierges are ready to assist you in planning your unforgettable getaway.
             </p>
             <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                      <input type="text" placeholder="John" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                   </div>
                   <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                      <input type="text" placeholder="Doe" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                   <input type="email" placeholder="john@example.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                   <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all" />
                </div>
                <div>
                   <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help?</label>
                   <textarea rows={4} placeholder="Tell us about your dream vacation..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none" />
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-primary-hover text-white font-bold py-4 rounded-xl shadow-[0_4px_20px_-5px_rgba(220,20,60,0.4)] hover:shadow-[0_8px_25px_-5px_rgba(220,20,60,0.6)] transition-all hover:-translate-y-1 cursor-pointer text-lg">
                   Send Message
                </button>
             </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-red-50 p-4 rounded-full text-primary shrink-0 shadow-sm border border-red-100">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Call Us</h3>
                    <p className="text-gray-600 mt-1 text-lg">+1 (800) WAVE-TOUR</p>
                    <p className="text-gray-400 text-sm mt-1">Mon-Fri, 9am - 8pm EST</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-red-50 p-4 rounded-full text-primary shrink-0 shadow-sm border border-red-100">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Email Us</h3>
                    <p className="text-gray-600 mt-1 text-lg">concierge@wavetours.com</p>
                    <p className="text-gray-400 text-sm mt-1">We typically reply within 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-red-50 p-4 rounded-full text-primary shrink-0 shadow-sm border border-red-100">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">Visit Us</h3>
                    <p className="text-gray-600 mt-1 text-lg">123 Luxury Avenue, Suite 500</p>
                    <p className="text-gray-400 text-sm mt-1">New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full h-64 md:h-80 bg-gray-200 rounded-[2rem] overflow-hidden shadow-lg border border-gray-100 relative">
               {/* Embed Google Maps placeholder */}
               <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.119763973046!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1689255260193!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
               ></iframe>
               <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/5 rounded-[2rem]"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
