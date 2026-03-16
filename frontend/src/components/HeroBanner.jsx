import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function HeroBanner({ image = "https://images.pexels.com/photos/32551068/pexels-photo-32551068.jpeg", headline = "Discover Your Perfect Gown", subheadline = "Timeless elegance meets modern style in every stitch", ctaText = "Shop Collection", ctaLink = "/products" }) {
  return (
    <section className="relative w-full h-screen min-h-[600px] md:min-h-[700px] lg:min-h-[800px] overflow-hidden bg-[#FFF8FA]">
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt="Elegant gown showcase"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1920x1080/FF6699/FFFFFF?text=Elegant+Gown';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 md:px-6 h-full flex items-center justify-center md:justify-start">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center md:text-left max-w-2xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="font-['Playfair_Display'] text-5xl md:text-7xl lg:text-8xl text-white leading-tight tracking-tight"
          >
            {headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="mt-6 text-lg md:text-xl text-white/90 max-w-md mx-auto md:mx-0"
          >
            {subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="mt-10"
          >
            <a
              href={ctaLink}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#FF6699] text-white font-['Inter'] font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
            >
              {ctaText}
              <Icon name="ArrowRight" className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}