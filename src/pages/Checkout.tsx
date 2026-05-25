import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Lock, CreditCard, Landmark, Smartphone, ChevronRight, Loader2, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as any;

  const [activeTab, setActiveTab] = useState<'card' | 'upi' | 'netbanking'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Expiry date formatting logic
  const [expiry, setExpiry] = useState('');
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length > 2) {
      val = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    setExpiry(val);
  };

  // Card number formatting logic
  const [cardNumber, setCardNumber] = useState('');
  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    let formatted = '';
    for (let i = 0; i < val.length; i++) {
      if (i > 0 && i % 4 === 0) formatted += ' ';
      formatted += val[i];
    }
    setCardNumber(formatted.substring(0, 19));
  };


  useEffect(() => {
    if (!state) {
      navigate('/packages');
    }
  }, [state, navigate]);

  if (!state) return null;

  const { packageId, packageTitle, numericPrice, travelers, date, name } = state;
  const subtotal = numericPrice * travelers;
  const taxes = Math.round(subtotal * 0.18); // Example 18% GST
  const total = subtotal + taxes;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-pearl-white flex items-center justify-center p-6 pt-24 -mt-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white max-w-lg w-full rounded-3xl shadow-2xl p-10 text-center border border-gray-100"
        >
          <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 relative">
             <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-20"></div>
             <CheckCircle size={48} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Confirmed!</h1>
          <p className="text-lg text-gray-500 mb-8 leading-relaxed">
            Thank you for choosing Wave Tours, <span className="font-semibold text-gray-900">{name.split(' ')[0]}</span>. Your dream vacation to <span className="font-semibold text-gray-900">{packageTitle}</span> is successfully booked.
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2">Booking Details</h3>
             <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                   <span className="text-gray-500">Destination</span>
                   <span className="font-semibold text-gray-900">{packageTitle}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-500">Travel Date</span>
                   <span className="font-semibold text-gray-900">{new Date(date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                   <span className="text-gray-500">Travelers</span>
                   <span className="font-semibold text-gray-900">{travelers} {travelers > 1 ? 'People' : 'Person'}</span>
                </div>
                <div className="flex justify-between pt-2 mt-2 border-t border-gray-200">
                   <span className="text-gray-900 font-bold">Total Paid</span>
                   <span className="font-bold text-primary">₹{total.toLocaleString('en-IN')}</span>
                </div>
             </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <Link to="/" className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-3 rounded-xl font-bold transition-colors">
               Back to Home
             </Link>
             <button className="flex-1 bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-md">
               <Download size={20} /> Receipt
             </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-pearl-white min-h-screen py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Secure Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Column: Payment Methods */}
          <div className="w-full lg:w-[60%]">
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-gray-900">Payment Method</h2>
                <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-full text-xs font-semibold">
                  <Lock size={14} /> 100% Secure & Encrypted
                </div>
              </div>

              {/* Payment Tabs */}
              <div className="flex flex-wrap gap-2 mb-8">
                 <button 
                  onClick={() => setActiveTab('card')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${activeTab === 'card' ? 'bg-red-50 text-primary border border-red-200' : 'bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100'}`}
                 >
                   <CreditCard size={18} /> Credit / Debit Card
                 </button>
                 <button 
                  onClick={() => setActiveTab('upi')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${activeTab === 'upi' ? 'bg-red-50 text-primary border border-red-200' : 'bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100'}`}
                 >
                   <Smartphone size={18} /> UPI / QR Code
                 </button>
                 <button 
                  onClick={() => setActiveTab('netbanking')}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${activeTab === 'netbanking' ? 'bg-red-50 text-primary border border-red-200' : 'bg-gray-50 text-gray-600 border border-transparent hover:bg-gray-100'}`}
                 >
                   <Landmark size={18} /> Net Banking
                 </button>
              </div>

              {/* Active Tab Content */}
              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'card' && (
                    <motion.form 
                      key="card"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onSubmit={handlePayment}
                      className="space-y-6"
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                        <div className="relative">
                           <input 
                              type="text" 
                              required
                              value={cardNumber}
                              onChange={handleCardChange}
                              placeholder="0000 0000 0000 0000" 
                              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 pl-12 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                           />
                           <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date (MM/YY)</label>
                           <input 
                              type="text" 
                              required
                              value={expiry}
                              onChange={handleExpiryChange}
                              placeholder="MM/YY" 
                              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                           />
                        </div>
                        <div>
                           <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                           <input 
                              type="password" 
                              maxLength={4}
                              required
                              placeholder="123" 
                              className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all font-mono"
                           />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name on Card</label>
                        <input 
                           type="text" 
                           required
                           placeholder="John Doe" 
                           defaultValue={name}
                           className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        />
                      </div>
                      
                      <button 
                        type="submit" 
                        disabled={isProcessing}
                        className="w-full bg-primary hover:bg-primary-hover text-white text-lg font-bold py-4 rounded-xl shadow-[0_4px_20px_-5px_rgba(220,20,60,0.4)] hover:shadow-[0_8px_25px_-5px_rgba(220,20,60,0.6)] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
                      >
                         {isProcessing ? (
                           <>
                             <Loader2 size={24} className="animate-spin" /> Processing Payment...
                           </>
                         ) : (
                           `Pay ₹${total.toLocaleString('en-IN')}`
                         )}
                      </button>
                    </motion.form>
                  )}

                  {activeTab === 'upi' && (
                    <motion.div 
                      key="upi"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex flex-col items-center justify-center py-8"
                    >
                       <div className="w-48 h-48 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center mb-6">
                          <span className="text-gray-400 font-medium">QR Code Placeholder</span>
                       </div>
                       <p className="text-gray-500 mb-6 text-center max-w-xs">Scan the QR code with any UPI app on your phone to complete the payment.</p>
                       <div className="w-full flex items-center justify-center gap-4 border-t border-gray-100 pt-6">
                         <span className="text-sm font-semibold text-gray-400">OR ENTER VPA:</span>
                         <input type="text" placeholder="yourupi@bank" className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-gray-900 max-w-[200px]" />
                         <button className="bg-gray-900 hover:bg-black text-white px-4 py-2 rounded-xl font-medium transition-colors">Verify</button>
                       </div>
                    </motion.div>
                  )}

                  {activeTab === 'netbanking' && (
                    <motion.div 
                      key="netbanking"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="py-6"
                    >
                       <label className="block text-sm font-medium text-gray-700 mb-4">Select your Bank</label>
                       <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                          {['HDFC Bank', 'ICICI Bank', 'SBI', 'Axis Bank', 'Kotak', 'Yes Bank'].map((bank) => (
                             <button key={bank} className="border border-gray-200 rounded-xl p-4 text-sm font-medium text-gray-700 hover:border-primary hover:text-primary transition-colors bg-gray-50 hover:bg-white text-center">
                               {bank}
                             </button>
                          ))}
                       </div>
                       <select className="w-full bg-gray-50 border border-gray-200 text-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all">
                          <option value="">Other Banks...</option>
                       </select>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="w-full lg:w-[40%]">
             <div className="sticky top-28 bg-white rounded-3xl p-6 md:p-8 shadow-xl border border-gray-100 z-10">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
                   <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden shrink-0">
                      <img src="https://images.unsplash.com/photo-1605649487212-4d5ce7823d89?q=80&w=400&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
                   </div>
                   <div className="flex-1">
                      <h3 className="font-bold text-gray-900">{packageTitle}</h3>
                      <p className="text-sm text-gray-500 mt-1">{travelers} {travelers > 1 ? 'Travelers' : 'Traveler'}</p>
                      <p className="text-sm text-gray-500">{new Date(date).toLocaleDateString()}</p>
                   </div>
                </div>

                <div className="space-y-4 text-gray-600 mb-6 pb-6 border-b border-gray-100">
                   <div className="flex justify-between">
                     <span>Base Price (x{travelers})</span>
                     <span className="font-medium text-gray-900">₹{subtotal.toLocaleString('en-IN')}</span>
                   </div>
                   <div className="flex justify-between text-sm text-gray-500">
                     <span>Taxes & Fees (18%)</span>
                     <span>₹{taxes.toLocaleString('en-IN')}</span>
                   </div>
                </div>

                <div className="flex justify-between items-end mb-8">
                   <div>
                     <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Total Payable</p>
                     <p className="text-3xl font-bold text-gray-900 mt-1">₹{total.toLocaleString('en-IN')}</p>
                   </div>
                </div>

                <div className="bg-green-50 rounded-xl p-4 flex items-start gap-3">
                   <CheckCircle className="text-green-600 shrink-0 mt-0.5" size={18} />
                   <p className="text-sm text-green-800 leading-relaxed">
                     Free cancellation up to 30 days before the trip. Flexible dates available.
                   </p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
