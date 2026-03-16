import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProductCard({ id, name, image, price, onAddToCart, onViewProduct }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="group bg-[#FFF8FA] rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] transition-all duration-300 overflow-hidden"
    >
      <div className="relative">
        <img
          src={image}
          alt={name}
          className="w-full h-80 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x800/e2e8f0/64748b?text=Dress';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button
          onClick={() => onViewProduct(id)}
          className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white"
        >
          <Icon name="Eye" className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      <div className="p-6">
        <h3 className="font-['Playfair_Display'] text-xl text-[#222222] mb-2">{name}</h3>
        <p className="text-2xl font-light text-[#222222] mb-4">${price.toFixed(2)}</p>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onAddToCart(id)}
          className="w-full bg-[#FF6699] text-white py-3 px-6 rounded-2xl font-medium transition-all duration-300 hover:bg-[#ff4d80] shadow-[0_4px_12px_rgba(255,102,153,0.3)] hover:shadow-[0_6px_20px_rgba(255,102,153,0.4)]"
        >
          Add to Cart
        </motion.button>
      </div>
    </motion.div>
  );
}