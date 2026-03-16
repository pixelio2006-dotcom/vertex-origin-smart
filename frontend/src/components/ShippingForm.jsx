import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ShippingForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.firstName) newErrors.firstName = 'First name is required';
    if (!form.lastName) newErrors.lastName = 'Last name is required';
    if (!form.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
    if (!form.phone) newErrors.phone = 'Phone is required';
    if (!form.address) newErrors.address = 'Address is required';
    if (!form.city) newErrors.city = 'City is required';
    if (!form.state) newErrors.state = 'State is required';
    if (!form.zip) newErrors.zip = 'ZIP code is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit(form);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-3xl mx-auto bg-[#FFF8FA] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.04)] p-8 md:p-12"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] text-[#222222] mb-8">Shipping Details</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">First Name</label>
          <div className="relative">
            <Icon name="User" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF6699]" />
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl border ${errors.firstName ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
              placeholder="Jane"
            />
          </div>
          {errors.firstName && <p className="text-xs text-[#FF6699] mt-1">{errors.firstName}</p>}
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">Last Name</label>
          <div className="relative">
            <Icon name="User" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF6699]" />
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl border ${errors.lastName ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
              placeholder="Doe"
            />
          </div>
          {errors.lastName && <p className="text-xs text-[#FF6699] mt-1">{errors.lastName}</p>}
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#222222] mb-2">Email Address</label>
          <div className="relative">
            <Icon name="Mail" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF6699]" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl border ${errors.email ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
              placeholder="jane.doe@example.com"
            />
          </div>
          {errors.email && <p className="text-xs text-[#FF6699] mt-1">{errors.email}</p>}
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#222222] mb-2">Phone Number</label>
          <div className="relative">
            <Icon name="Phone" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF6699]" />
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl border ${errors.phone ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
              placeholder="+1 555 123 4567"
            />
          </div>
          {errors.phone && <p className="text-xs text-[#FF6699] mt-1">{errors.phone}</p>}
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-[#222222] mb-2">Street Address</label>
          <div className="relative">
            <Icon name="MapPin" className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#FF6699]" />
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              className={`w-full pl-10 pr-4 py-3 rounded-2xl border ${errors.address ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
              placeholder="123 Glamour Lane"
            />
          </div>
          {errors.address && <p className="text-xs text-[#FF6699] mt-1">{errors.address}</p>}
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-2xl border ${errors.city ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
            placeholder="New York"
          />
          {errors.city && <p className="text-xs text-[#FF6699] mt-1">{errors.city}</p>}
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">State</label>
          <input
            name="state"
            value={form.state}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-2xl border ${errors.state ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
            placeholder="NY"
          />
          {errors.state && <p className="text-xs text-[#FF6699] mt-1">{errors.state}</p>}
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">ZIP Code</label>
          <input
            name="zip"
            value={form.zip}
            onChange={handleChange}
            className={`w-full px-4 py-3 rounded-2xl border ${errors.zip ? 'border-[#FF6699]' : 'border-gray-200'} bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300`}
            placeholder="10001"
          />
          {errors.zip && <p className="text-xs text-[#FF6699] mt-1">{errors.zip}</p>}
        </div>
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-[#222222] mb-2">Country</label>
          <select
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-white text-[#222222] focus:outline-none focus:ring-2 focus:ring-[#FF6699] transition duration-300"
          >
            <option>United States</option>
            <option>Canada</option>
            <option>United Kingdom</option>
            <option>Australia</option>
          </select>
        </div>
        <div className="md:col-span-2 mt-4">
          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#FF6699] text-white py-4 rounded-2xl font-semibold shadow-[0_4px_16px_rgba(255,102,153,0.3)] hover:shadow-[0_6px_20px_rgba(255,102,153,0.4)] transition-all duration-300 flex items-center justify-center gap-3"
          >
            {loading ? (
              <>
                <Icon name="Loader" className="w-5 h-5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Icon name="CheckCircle" className="w-5 h-5" />
                Continue to Payment
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}