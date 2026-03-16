import React, { useState, lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import ShippingForm from '../components/ShippingForm';
import PaymentMethodSelect from '../components/PaymentMethodSelect';
import OrderSummary from '../components/OrderSummary';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Elegant Dress",
  price: () => parseFloat(faker.commerce?.price?.() || "89.99"),
  int: (opts) => faker.number?.int?.(opts) || 1,
  fullName: () => faker.person?.fullName?.() || "Jane Doe",
  email: () => faker.internet?.email?.() || "user@example.com",
  phone: () => faker.phone?.number?.() || "+1 555 123 4567",
  street: () => faker.location?.streetAddress?.() || "123 Main St",
  city: () => faker.location?.city?.() || "New York",
  state: () => faker.location?.state?.() || "NY",
  zip: () => faker.location?.zipCode?.() || "10001",
};

const generateMockCart = () => ({
  cart_items: Array.from({ length: 3 }, () => ({
    id: fake.uuid(),
    product_id: fake.int({ min: 1, max: 100 }),
    name: fake.productName(),
    image: "https://images.pexels.com/photos/30250091/pexels-photo-30250091.png",
    price: fake.price(),
    quantity: fake.int({ min: 1, max: 3 }),
    size: ["XS", "S", "M", "L"][fake.int({ min: 0, max: 3 })],
  })),
  subtotal: 0,
  tax: 0,
  total: 0,
});

const Footer = lazy(() => import('../components/Footer'));

export default function Checkout() {
  const [cartData, setCartData] = useState(() => {
    const data = generateMockCart();
    data.subtotal = data.cart_items.reduce((s, i) => s + i.price * i.quantity, 0);
    data.tax = data.subtotal * 0.08;
    data.total = data.subtotal + data.tax;
    return data;
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleShippingSubmit = (shipping) => {
    setLoading(true);
    setTimeout(() => {
      setOrderPlaced(true);
      setLoading(false);
    }, 1500);
  };

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Shop Dresses', route: '/products' },
    { label: 'Cart', route: '/cart' },
    { label: 'Contact', route: '/contact' },
  ];

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#FFF8FA] font-['Inter']">
        <Header navigationLinks={navLinks} />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-4 md:px-6 py-24 text-center"
        >
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="w-24 h-24 bg-[#FF6699] rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Icons.CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            <h1 className="text-4xl font-['Playfair_Display'] text-[#222222] mb-4">Order Confirmed</h1>
            <p className="text-gray-600 mb-8">Thank you for your purchase. Your elegant gowns will arrive soon.</p>
            <a
              href="/"
              className="inline-flex items-center gap-3 px-6 py-3 bg-[#FF6699] text-white rounded-2xl hover:bg-[#e65a87] transition-colors duration-300"
            >
              Continue Shopping
            </a>
          </div>
        </motion.div>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF8FA] font-['Inter']">
      <Header navigationLinks={navLinks} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="container mx-auto px-4 md:px-6 py-12 md:py-20"
      >
        <motion.h1
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-['Playfair_Display'] text-[#222222] mb-12 text-center"
        >
          Secure Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
          <div className="lg:col-span-2 space-y-12">
            <ShippingForm onSubmit={handleShippingSubmit} loading={loading} />
            <PaymentMethodSelect selectedMethod={paymentMethod} onChange={setPaymentMethod} />
          </div>

          <div className="lg:col-span-1">
            <OrderSummary
              items={cartData.cart_items}
              subtotal={cartData.subtotal}
              tax={cartData.tax}
              total={cartData.total}
            />
          </div>
        </div>
      </motion.div>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}