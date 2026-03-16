import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProductGrid({ products = [], onAddToCart, onViewProduct }) {
  if (!products.length) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="text-center">
          <p className="text-gray-500 font-['Inter']">No gowns found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {products.map((product, idx) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-shadow duration-300 overflow-hidden"
          >
            <div
              className="relative w-full h-96 bg-cover bg-center"
              style={{ backgroundImage: `url(${product.image})` }}
              onClick={() => onViewProduct(product.id)}
            >
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-6 py-3 bg-white/90 text-gray-900 font-['Inter'] text-sm tracking-wide rounded-full">Quick View</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-['Playfair_Display'] text-2xl text-gray-900 mb-2">{product.name}</h3>
              <p className="font-['Inter'] text-gray-500 mb-4">{product.description}</p>
              <div className="flex items-center justify-between">
                <span className="font-['Playfair_Display'] text-3xl text-gray-900">${product.price}</span>
                <button
                  onClick={() => onAddToCart(product.id)}
                  className="px-5 py-3 bg-[#FF6699] text-white font-['Inter'] text-sm tracking-wide rounded-2xl hover:bg-[#e65a87] active:scale-95 transition-all duration-300"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}