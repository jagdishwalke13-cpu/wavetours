import React, { useState } from 'react';
import { X, Mail, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');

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
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 pointer-events-auto relative">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors bg-gray-100 hover:bg-gray-200 p-2 rounded-full cursor-pointer"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                <p className="text-gray-500 mt-2">Sign in or create an account</p>
              </div>

              <div className="space-y-6">
                <button className="w-full bg-white border border-gray-200 text-gray-700 py-3 px-4 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 font-medium cursor-pointer shadow-sm">
                  <Mail size={20} className="text-red-500" />
                  Continue with Google (Gmail)
                </button>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-gray-200"></div>
                  <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">Or log in with phone</span>
                  <div className="flex-grow border-t border-gray-200"></div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 w-full mb-1">
                      Phone Number
                    </label>
                    <div className="flex flex-row relative h-[50px]">
                      <div className="relative flex items-center bg-gray-50 border border-gray-200 border-r-0 rounded-l-xl px-3 cursor-pointer hover:bg-gray-100">
                        <span className="text-gray-600 font-medium">+1</span>
                        <ChevronDown size={16} className="text-gray-400 ml-1" />
                      </div>
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        placeholder="123-456-7890"
                        className="flex-1 bg-white border border-gray-200 rounded-r-xl px-4 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow text-gray-900"
                        maxLength={10}
                      />
                    </div>
                  </div>
                  
                  <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 px-4 rounded-xl transition-all shadow-md hover:shadow-lg font-medium cursor-pointer flex items-center justify-center gap-2">
                    <Phone size={18} />
                    Send OTP
                  </button>
                </div>
              </div>
              
              <p className="text-center text-xs text-gray-400 mt-8">
                By continuing, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
