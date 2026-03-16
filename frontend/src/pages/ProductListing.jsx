import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || 'Elegant Dress',
  price: () => parseFloat(faker.commerce?.price?.({ min: 89, max: 399 }) || '129.99'),
  category: () => faker.helpers?.arrayElement?.(['Casual Dresses','Evening Dresses','Cocktail Dresses','Wedding Dresses','Summer Dresses']) || 'Evening Dresses',
  stock: () => faker.number?.int?.({ min: 0, max: 15 }) || 5,
  description: () => faker.commerce?.productDescription?.() || 'Stunning gown crafted with premium fabrics.'
};

const generateProducts = (count = 24) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  name: fake.productName(),
  price: fake.price(),
  image: `https://images.pexels.com/photos/6005196/pexels-photo-6005196.jpeg-dress}`,
  category: fake.category(),
  stock: fake.stock(),
  description: fake.description()
}));

const categories = ['All','Casual Dresses','Evening Dresses','Cocktail Dresses','Wedding Dresses','Summer Dresses'];

const navigationLinks = [
  { route: '/', label: 'Home' },
  { route: '/products', label: 'Shop Dresses' },
  { route: '/cart', label: 'Cart' },
  { route: '/contact', label: 'Contact' }
];

export default function ProductListing() {
  const [products] = useState(() => generateProducts(24));
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory),
    [products, selectedCategory]
  );

  const handleAddToCart = (id) => {
    const item = products.find(p => p.id === id);
    if (!item) return;
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing) {
        return prev.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleViewProduct = (id) => {
    window.location.href = `/products/${id}`;
  };

  return (
    <div className="min-h-screen bg-[#FFF8FA] font-['Inter']">
      <Header navigationLinks={navigationLinks} />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="pt-32 pb-12"
      >
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl text-[#222222] font-['Playfair_Display'] tracking-tight mb-4"
          >
            Discover Your Gown
          </motion.h1>
          <motion.p
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Curated elegance for every occasion — from intimate soirées to grand celebrations.
          </motion.p>
        </div>
      </motion.section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="sticky top-20 z-40 bg-[#FFF8FA]/90 backdrop-blur-sm py-4 shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
      >
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onChange={setSelectedCategory}
        />
      </motion.div>

      <ProductGrid
        products={filteredProducts}
        onAddToCart={handleAddToCart}
        onViewProduct={handleViewProduct}
      />

      <Footer />
    </div>
  );
}