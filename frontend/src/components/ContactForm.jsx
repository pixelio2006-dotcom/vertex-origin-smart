import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ContactForm({ onSubmit, loading, successMessage }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validate = (field, value) => {
    switch (field) {
      case 'name':
        return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email' : '';
      case 'message':
        return value.trim().length < 10 ? 'Message must be at least 10 characters' : '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {
      name: validate('name', formData.name),
      email: validate('email', formData.email),
      message: validate('message', formData.message)
    };
    setErrors(newErrors);
    setTouched({ name: true, email: true, message: true });

    if (!Object.values(newErrors).some(err => err)) {
      onSubmit(formData);
    }
  };

  useEffect(() => {
    if (successMessage) {
      setFormData({ name: '', email: '', message: '' });
      setTouched({});
      setErrors({});
    }
  }, [successMessage]);

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto bg-[#FFF8FA] p-8 md:p-12 rounded-2xl shadow-[0_10px_35px_-10px_rgba(0,0,0,0.08)]"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl text-[#222222] mb-2">
          Get in Touch
        </h2>
        <p className="font-['Inter'] text-base text-gray-600">
          We’d love to hear from you. Send us a message and we’ll respond as soon as possible.
        </p>
      </motion.div>

      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <label htmlFor="name" className="block font-['Inter'] text-sm font-medium text-[#222222] mb-2">
            Full Name
          </label>
          <div className="relative">
            <input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 font-['Inter'] text-base text-[#222222] bg-white border ${
                errors.name && touched.name ? 'border-[#FF6699]' : 'border-gray-200'
              } rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF6699] focus:border-transparent transition-all duration-300`}
              placeholder="Your full name"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Icon name="User" className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          {errors.name && touched.name && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 font-['Inter'] text-sm text-[#FF6699]"
            >
              {errors.name}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <label htmlFor="email" className="block font-['Inter'] text-sm font-medium text-[#222222] mb-2">
            Email Address
          </label>
          <div className="relative">
            <input
              type="email"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 font-['Inter'] text-base text-[#222222] bg-white border ${
                errors.email && touched.email ? 'border-[#FF6699]' : 'border-gray-200'
              } rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF6699] focus:border-transparent transition-all duration-300`}
              placeholder="your.email@example.com"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <Icon name="Mail" className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          {errors.email && touched.email && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 font-['Inter'] text-sm text-[#FF6699]"
            >
              {errors.email}
            </motion.p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <label htmlFor="message" className="block font-['Inter'] text-sm font-medium text-[#222222] mb-2">
            Your Message
          </label>
          <div className="relative">
            <textarea
              name="message"
              id="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`w-full px-4 py-3 font-['Inter'] text-base text-[#222222] bg-white border ${
                errors.message && touched.message ? 'border-[#FF6699]' : 'border-gray-200'
              } rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#FF6699] focus:border-transparent resize-none transition-all duration-300`}
              placeholder="Tell us how we can help you..."
            />
            <div className="absolute right-4 top-4">
              <Icon name="MessageCircle" className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          {errors.message && touched.message && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 font-['Inter'] text-sm text-[#FF6699]"
            >
              {errors.message}
            </motion.p>
          )}
        </motion.div>
      </div>

      {successMessage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-green-50 border border-green-200 rounded-2xl"
        >
          <div className="flex items-center space-x-3">
            <Icon name="CheckCircle" className="w-5 h-5 text-green-600" />
            <span className="font-['Inter'] text-sm text-green-800">{successMessage}</span>
          </div>
        </motion.div>
      )}

      <motion.button
        type="submit"
        disabled={loading}
        className="mt-8 w-full inline-flex items-center justify-center px-6 py-4 font-['Inter'] font-semibold text-white bg-[#FF6699] rounded-2xl shadow-lg hover:bg-[#ff4d88] hover:scale-[1.02] active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FF6699] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        {loading ? (
          <>
            <Icon name="Loader2" className="w-5 h-5 mr-3 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Icon name="Send" className="w-5 h-5 mr-3" />
            Send Message
          </>
        )}
      </motion.button>
    </motion.form>
  );
}