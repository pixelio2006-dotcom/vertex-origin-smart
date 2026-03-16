import React from 'react';
import { motion } from 'framer-motion';

const MapPlaceholder = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full h-full bg-[#FFF8FA] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.04)] overflow-hidden"
    >
      <div className="relative w-full h-full">
        <img
          src="https://images.pexels.com/photos/31763620/pexels-photo-31763620.jpeg"
          alt="Glamor Gowns Fusion boutique location"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/FFF8FA/FF6699?text=Our+Boutique';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
          <h3 className="font-['Playfair_Display'] text-xl text-[#222222] mb-2">Visit Our Boutique</h3>
          <p className="font-['Inter'] text-sm text-gray-700 leading-relaxed">
            123 Fashion Avenue<br />
            New York, NY 10001<br />
            Mon-Sat: 10AM-8PM
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default MapPlaceholder;