import React from 'react';
import { motion } from 'framer-motion';

export default function CategoryFilter({ categories, selectedCategory, onChange }) {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <motion.button
              key={cat}
              onClick={() => onChange(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={[
                'flex-shrink-0 px-5 py-2.5 rounded-2xl font-["Inter"] text-sm font-medium transition-all duration-300',
                'shadow-[0_4px_12px_rgba(0,0,0,0.04)]',
                isActive
                  ? 'bg-[#FF6699] text-white shadow-[0_6px_20px_rgba(255,102,153,0.25)]'
                  : 'bg-white text-[#222222] hover:bg-[#FFF8FA] hover:text-[#FF6699]'
              ].join(' ')}
            >
              {cat}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}