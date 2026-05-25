import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export function WhatsAppWidget() {
  return (
    <motion.a
      href="https://wa.me/1234567890"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer flex items-center justify-center"
      animate={{
        boxShadow: [
          "0 0 0 0 rgba(37, 211, 102, 0.7)",
          "0 0 0 15px rgba(37, 211, 102, 0)",
        ],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      aria-label="Chat with us on WhatsApp"
    >
      <MessageCircle size={32} />
    </motion.a>
  );
}
