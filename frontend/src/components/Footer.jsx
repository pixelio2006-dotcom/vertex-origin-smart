import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ footerLinks = [], storeInfo = {}, socialLinks = [] }) {
  const defaultStoreInfo = {
    name: 'Glamor Gowns Fusion',
    tagline: 'Elegant dresses for every moment',
    address: '123 Fashion Ave, New York, NY 10001',
    phone: '(555) 123-4567',
    email: 'hello@glamorgownsfusion.com'
  };

  const defaultSocialLinks = [
    { name: 'Instagram', icon: 'Instagram', url: '#' },
    { name: 'Facebook', icon: 'Facebook', url: '#' },
    { name: 'Pinterest', icon: 'Pinterest', url: '#' },
    { name: 'Twitter', icon: 'Twitter', url: '#' }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FFF8FA] border-t border-pink-100 mt-auto">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link to="/" className="inline-block mb-4">
              <h3 className="text-2xl font-bold text-[#222222] font-['Playfair_Display'] tracking-tight">
                {storeInfo.name || defaultStoreInfo.name}
              </h3>
            </Link>
            <p className="text-gray-600 mb-6 max-w-xs">
              {storeInfo.tagline || defaultStoreInfo.tagline}
            </p>
            <div className="space-y-2 text-sm text-gray-600">
              <p>{storeInfo.address || defaultStoreInfo.address}</p>
              <p>
                <a href={`tel:${storeInfo.phone || defaultStoreInfo.phone}`} className="hover:text-[#FF6699] transition-colors duration-300">
                  {storeInfo.phone || defaultStoreInfo.phone}
                </a>
              </p>
              <p>
                <a href={`mailto:${storeInfo.email || defaultStoreInfo.email}`} className="hover:text-[#FF6699] transition-colors duration-300">
                  {storeInfo.email || defaultStoreInfo.email}
                </a>
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-[#222222] mb-4 font-['Playfair_Display']">Quick Links</h4>
            <nav className="space-y-3">
              {(footerLinks.length > 0 ? footerLinks : [
                { label: 'Home', route: '/' },
                { label: 'Shop Dresses', route: '/products' },
                { label: 'Cart', route: '/cart' },
                { label: 'Contact', route: '/contact' }
              ]).map((link, index) => (
                <motion.div
                  key={link.route}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={link.route}
                    className="block text-gray-600 hover:text-[#FF6699] transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-[#222222] mb-4 font-['Playfair_Display']">Customer Care</h4>
            <nav className="space-y-3">
              {['Size Guide', 'Shipping & Returns', 'Care Instructions', 'FAQ'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to="#"
                    className="block text-gray-600 hover:text-[#FF6699] transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-[#222222] mb-4 font-['Playfair_Display']">Follow Us</h4>
            <p className="text-gray-600 mb-4 text-sm">Stay inspired with our latest collections and styling tips.</p>
            <div className="flex space-x-4">
              {(socialLinks.length > 0 ? socialLinks : defaultSocialLinks).map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 bg-white border border-pink-200 rounded-full flex items-center justify-center text-[#FF6699] hover:bg-[#FF6699] hover:text-white hover:border-[#FF6699] transition-all duration-300 shadow-sm hover:shadow-md"
                  aria-label={social.name}
                >
                  <Icon name={social.icon} className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-pink-100 mt-12 pt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            © {currentYear} {storeInfo.name || defaultStoreInfo.name}. All rights reserved.
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Designed with elegance for the modern woman.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}