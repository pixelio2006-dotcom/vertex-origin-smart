import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ navigationLinks }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="sticky top-0 z-50 bg-[#FFF8FA]/90 backdrop-blur-sm shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-[#222222] font-['Playfair_Display']"
          >
            glamor-gowns-fusion
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navigationLinks.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className="text-[#222222] hover:text-[#FF6699] transition-colors duration-300 font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-2xl hover:bg-white/60 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            <Icon name={isOpen ? 'X' : 'Menu'} className="w-6 h-6 text-[#222222]" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-[#FFF8FA] border-t border-gray-200"
          >
            <nav className="container mx-auto px-4 py-6 space-y-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.route}
                  to={link.route}
                  onClick={() => setIsOpen(false)}
                  className="block text-[#222222] hover:text-[#FF6699] transition-colors duration-300 font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}