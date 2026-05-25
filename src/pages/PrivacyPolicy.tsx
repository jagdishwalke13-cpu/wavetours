import React from 'react';
import { motion } from 'motion/react';

export function PrivacyPolicy() {
  return (
    <div className="bg-pearl-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-20 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 border-b border-gray-200 pb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">Privacy Policy</h1>
          <p className="text-gray-500 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-12 text-gray-600 max-w-none"
        >
          <section>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-primary pl-4">1. Introduction</h2>
             <p className="leading-loose text-lg">
               Welcome to Wave Tours. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you. We believe in complete transparency and have designed this policy to be as clear and accessible as possible.
             </p>
          </section>

          <section>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-primary pl-4">2. The Data We Collect About You</h2>
             <p className="leading-loose text-lg mb-6">
               Personal data, or personal information, means any information about an individual from which that person can be identified. It does not include data where the identity has been removed (anonymous data).
             </p>
             <ul className="list-disc pl-6 space-y-4 text-lg">
               <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
               <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
               <li><strong>Transaction Data</strong> includes details about payments to and from you and other details of products and services you have purchased from us.</li>
               <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions.</li>
             </ul>
          </section>

          <section>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-primary pl-4">3. How We Use Your Personal Data</h2>
             <p className="leading-loose text-lg mb-4">
               We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
             </p>
             <ul className="list-disc pl-6 space-y-4 text-lg mb-4">
               <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., booking a tour package).</li>
               <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
               <li>Where we need to comply with a legal obligation.</li>
             </ul>
             <p className="leading-loose text-lg">
                We do not sell your personal data to any third parties for marketing purposes.
             </p>
          </section>
          
          <section>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-primary pl-4">4. Data Security</h2>
             <p className="leading-loose text-lg">
               We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
             </p>
          </section>

          <section>
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-primary pl-4">5. Your Legal Rights</h2>
             <p className="leading-loose text-lg mb-4">
               Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to:
             </p>
             <ul className="list-disc pl-6 space-y-4 text-lg">
               <li>Request access to your personal data.</li>
               <li>Request correction of your personal data.</li>
               <li>Request erasure of your personal data.</li>
               <li>Object to processing of your personal data.</li>
               <li>Request restriction of processing your personal data.</li>
             </ul>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
