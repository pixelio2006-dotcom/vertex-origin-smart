import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function OrderSummary({ items, subtotal, tax, total }) {
  const summaryVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.section
      className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.08)]"
      initial="hidden"
      animate="visible"
      variants={summaryVariants}
    >
      <motion.h2
        className="font-['Playfair_Display'] text-2xl md:text-3xl text-[#222222] mb-6"
        variants={itemVariants}
      >
        Order Summary
      </motion.h2>

      <motion.div className="space-y-4 mb-6" variants={itemVariants}>
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between py-3 border-b border-gray-100"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-sm bg-gray-50">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=Dress';
                  }}
                />
              </div>
              <div>
                <p className="font-medium text-[#222222] font-['Inter']">{item.name}</p>
                <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
              </div>
            </div>
            <p className="font-medium text-[#222222] font-['Inter']">${item.price.toFixed(2)}</p>
          </div>
        ))}
      </motion.div>

      <motion.div className="space-y-3 mb-6" variants={itemVariants}>
        <div className="flex justify-between">
          <span className="text-gray-600 font-['Inter']">Subtotal</span>
          <span className="font-medium text-[#222222] font-['Inter']">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 font-['Inter']">Tax</span>
          <span className="font-medium text-[#222222] font-['Inter']">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between pt-3 border-t border-gray-200">
          <span className="font-semibold text-lg text-[#222222] font-['Playfair_Display']">Total</span>
          <span className="font-semibold text-lg text-[#222222] font-['Playfair_Display']">${total.toFixed(2)}</span>
        </div>
      </motion.div>

      <motion.div
        className="flex items-center justify-between text-sm text-[#FF6699] bg-[#FFF8FA] rounded-2xl p-4"
        variants={itemVariants}
      >
        <div className="flex items-center gap-2">
          <Icon name="Truck" className="w-5 h-5" />
          <span className="font-medium font-['Inter']">Complimentary Shipping</span>
        </div>
        <Icon name="CheckCircle" className="w-5 h-5" />
      </motion.div>
    </motion.section>
  );
}