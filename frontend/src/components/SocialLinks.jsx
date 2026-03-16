import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SocialLinks({ links }) {
  const defaultLinks = [
    { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com' },
    { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com' },
    { name: 'Twitter', icon: 'Twitter', url: 'https://twitter.com' },
    { name: 'Pinterest', icon: 'Pinterest', url: 'https://pinterest.com' }
  ];

  const socialLinks = links || defaultLinks;

  return (
    <div className="flex items-center gap-4">
      {socialLinks.map((link, index) => (
        <motion.a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-10 h-10 rounded-full bg-[#FF6699] text-white flex items-center justify-center shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:bg-[#FF4477]">
            <Icon name={link.icon} className="w-5 h-5" />
          </div>
          <span className="sr-only">{link.name}</span>
        </motion.a>
      ))}
    </div>
  );
}