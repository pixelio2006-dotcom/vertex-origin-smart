import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CartItem({ id, name, image, price, quantity, size, onIncrease, onDecrease, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="flex items-center gap-6 p-6 bg-[#FFF8FA] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-300"
    >
      <div className="w-24 h-32 rounded-2xl overflow-hidden flex-shrink-0">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/150x200/e2e8f0/64748b?text=Dress';
          }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-['Playfair_Display'] text-lg md:text-xl text-[#222222] font-semibold truncate">
          {name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">Size: {size}</p>
        <p className="text-lg font-semibold text-[#222222] mt-2">${price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onDecrease}
          className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors duration-300"
        >
          <Icon name="Minus" className="w-4 h-4" />
        </motion.button>
        <span className="w-8 text-center font-medium text-[#222222]">{quantity}</span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onIncrease}
          className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors duration-300"
        >
          <Icon name="Plus" className="w-4 h-4" />
        </motion.button>
      </div>

      <div className="flex flex-col items-end gap-2 ml-4">
        <p className="font-['Playfair_Display'] text-lg font-semibold text-[#222222]">
          ${(price * quantity).toFixed(2)}
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRemove}
          className="text-sm text-[#FF6699] hover:text-pink-700 transition-colors duration-300"
        >
          Remove
        </motion.button>
      </div>
    </motion.div>
  );
}