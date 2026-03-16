import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import StoreInfoCard from '../components/StoreInfoCard';
import MapPlaceholder from '../components/MapPlaceholder';
import SocialLinks from '../components/SocialLinks';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Jane Doe',
  email: () => faker.internet?.email?.() || 'user@example.com',
  sentence: () => faker.lorem?.sentence?.() || 'Thank you for reaching out!',
  street: () => faker.location?.streetAddress?.() || '123 Fashion Ave',
  city: () => faker.location?.city?.() || 'New York',
  state: () => faker.location?.state?.() || 'NY',
  zip: () => faker.location?.zipCode?.() || '10001',
  phone: () => faker.phone?.number?.() || '(555) 123-4567',
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const navigationLinks = [
    { label: 'Home', route: '/' },
    { label: 'Shop Dresses', route: '/products' },
    { label: 'Cart', route: '/cart' },
    { label: 'Contact', route: '/contact' },
  ];

  const handleSubmit = (data) => {
    setLoading(true);
    setTimeout(() => {
      setSuccess(fake.sentence());
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8FA] font-['Inter']">
      <Header navigationLinks={navigationLinks} />

      <main className="flex-1 container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 md:mb-16"
        >
          <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl text-[#222222] mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions about sizing, availability, or styling? We're here to help you find the perfect gown.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ContactForm onSubmit={handleSubmit} loading={loading} successMessage={success} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <StoreInfoCard
              address={`${fake.street()}, ${fake.city()}, ${fake.state()} ${fake.zip()}`}
              email="hello@glamorgownsfusion.com"
              phone={fake.phone()}
            />
            <MapPlaceholder />
            <div className="flex items-center justify-between">
              <span className="font-['Inter'] text-gray-600">Follow us for inspiration</span>
              <SocialLinks />
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;