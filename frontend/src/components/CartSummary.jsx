import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CartSummary({ items, subtotal, tax, total, onCheckout }) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-sm bg-[#FFF8FA] rounded-2xl p-6 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.08)]"
    >
      <h2 className="font-['Playfair_Display'] text-2xl text-[#222222] mb-6">Order Summary</h2>

      <div className="space-y-4 mb-6">
        <div className="flex justify-between text-[#555555]">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-[#555555]">
          <span>Estimated Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-200 pt-4 flex justify-between font-semibold text-[#222222]">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onCheckout}
        className="w-full bg-[#FF6699] text-white py-3 rounded-2xl font-semibold shadow-md hover:bg-[#e65a88] transition-colors duration-300"
      >
        Proceed to Checkout
      </motion.button>

      <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#777777]">
        <Icon name="Lock" size={14} />
        <span>Secure Checkout</span>
      </div>

      {items.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-[#888888] text-center">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
      )}
    </motion.aside>
  );
}