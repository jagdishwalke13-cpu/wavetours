import React, { useState } from 'react';
import { X, Minus, Plus, ChevronDown, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek, isBefore, startOfToday } from 'date-fns';

function CustomDatePicker({ date, setDate }: { date: string; setDate: (d: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(startOfToday());

  const today = startOfToday();
  const selectedDate = date ? new Date(date) : null;

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  return (
    <div className="relative">
      <div 
        className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 flex items-center justify-between cursor-pointer focus-within:ring-2 focus-within:ring-primary focus-within:border-transparent transition-all"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={date ? "text-gray-900 font-medium" : "text-gray-400"}>
          {date ? format(new Date(date), 'MMM d, yyyy') : 'Select travel date'}
        </span>
        <CalendarIcon size={20} className="text-gray-400" />
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 mt-2 bg-white rounded-3xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.2)] border border-gray-100 p-5 z-50 w-full sm:w-[320px] origin-top"
            >
              <div className="flex justify-between items-center mb-6">
                <button 
                  type="button" 
                  onClick={prevMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 hover:text-primary text-gray-600 transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <h3 className="font-bold text-gray-900 text-lg">{format(currentMonth, 'MMMM yyyy')}</h3>
                <button 
                  type="button" 
                  onClick={nextMonth}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 hover:text-primary text-gray-600 transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center mb-3">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                  <div key={day} className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-2 gap-x-1 justify-items-center">
                {days.map((d, i) => {
                  const isSelected = selectedDate && isSameDay(d, selectedDate);
                  const isCurrentMonth = isSameMonth(d, currentMonth);
                  const isPast = isBefore(d, today);
                  const isTodayDate = isSameDay(d, today);

                  return (
                    <button
                      key={i}
                      type="button"
                      disabled={isPast}
                      onClick={() => {
                          setDate(format(d, 'yyyy-MM-dd'));
                          setIsOpen(false);
                      }}
                      className={`
                        w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200
                        ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
                        ${isPast && isCurrentMonth ? 'opacity-40 cursor-not-allowed' : ''}
                        ${!isPast && !isSelected ? 'hover:bg-red-50 hover:text-primary cursor-pointer' : ''}
                        ${isSelected ? 'bg-primary text-white shadow-md scale-110' : ''}
                        ${isTodayDate && !isSelected ? 'border-2 border-primary text-primary' : 'border-2 border-transparent'}
                      `}
                    >
                      {format(d, 'd')}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

interface PreBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageId: string;
  packageTitle: string;
  packagePrice: string;
  numericPrice: number;
}

export function PreBookingModal({
  isOpen,
  onClose,
  packageId,
  packageTitle,
  packagePrice,
  numericPrice
}: PreBookingModalProps) {
  const navigate = useNavigate();
  const [travelers, setTravelers] = useState(2);
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const incrementTravelers = () => setTravelers((prev) => prev < 20 ? prev + 1 : prev);
  const decrementTravelers = () => setTravelers((prev) => prev > 1 ? prev - 1 : prev);

  const handleProceed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) return;
    
    onClose();
    navigate('/checkout', {
      state: {
        packageId,
        packageTitle,
        numericPrice,
        travelers,
        date,
        name,
        email,
        phone
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden pointer-events-auto relative flex flex-col max-h-[90vh]">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-sm z-10">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Let's Get Started!</h2>
                  <p className="text-gray-500">Tell us about your trip for <span className="font-semibold text-primary">{packageTitle}</span></p>
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 p-2 rounded-full cursor-pointer"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 overflow-y-auto">
                <form id="pre-booking-form" onSubmit={handleProceed} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@example.com"
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Number</label>
                    <div className="flex flex-row relative h-[50px]">
                      <div className="relative flex items-center bg-gray-50 border border-gray-200 border-r-0 rounded-l-xl px-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                        <span className="text-gray-600 font-medium">+1</span>
                        <ChevronDown size={16} className="text-gray-400 ml-1" />
                        <select className="absolute inset-0 opacity-0 cursor-pointer">
                           <option value="+1">US (+1)</option>
                           <option value="+91">IN (+91)</option>
                           <option value="+44">UK (+44)</option>
                        </select>
                      </div>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        placeholder="1234567890"
                        className="flex-1 bg-gray-50 border border-gray-200 rounded-r-xl px-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-gray-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Travel Date</label>
                      <CustomDatePicker date={date} setDate={setDate} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Number of Travelers</label>
                      <p className="text-xs text-gray-400 mb-2">Adults & Children</p>
                      <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-1 h-[50px]">
                        <button
                          type="button"
                          onClick={decrementTravelers}
                          className="w-10 h-10 flex items-center justify-center bg-white text-gray-700 rounded-lg shadow-sm hover:text-primary hover:bg-red-50 transition-colors disabled:opacity-50 cursor-pointer"
                          disabled={travelers <= 1}
                        >
                          <Minus size={18} />
                        </button>
                        <span className="text-lg font-bold text-gray-900 min-w-[2rem] text-center">{travelers}</span>
                        <button
                          type="button"
                          onClick={incrementTravelers}
                          className="w-10 h-10 flex items-center justify-center bg-white text-gray-700 rounded-lg shadow-sm hover:text-primary hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Plus size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              <div className="p-6 border-t border-gray-100 bg-gray-50 sticky bottom-0 z-10 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Base Price</p>
                  <p className="text-lg font-bold text-gray-900">{packagePrice} <span className="text-sm text-gray-500 font-normal">/ person</span></p>
                </div>
                <button
                  type="submit"
                  form="pre-booking-form"
                  className="bg-primary hover:bg-primary-hover text-white py-3 px-8 rounded-xl font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
                >
                  Proceed to Payment
                </button>
              </div>
              
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
