import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const methods = [
  {
    id: 'card',
    label: 'Credit / Debit Card',
    description: 'Visa, Mastercard, Amex',
    icon: 'CreditCard'
  },
  {
    id: 'paypal',
    label: 'PayPal',
    description: 'Fast & secure checkout',
    icon: 'Wallet'
  },
  {
    id: 'apple',
    label: 'Apple Pay',
    description: 'Touch ID or Face ID',
    icon: 'Smartphone'
  },
  {
    id: 'klarna',
    label: 'Klarna',
    description: 'Pay in 3, no interest',
    icon: 'Clock'
  }
];

export default function PaymentMethodSelect({ selectedMethod, onChange }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <h3 className="font-['Playfair_Display'] text-2xl text-[#222222]">Payment Method</h3>
        <p className="text-sm text-gray-600">Select your preferred way to pay</p>
      </div>

      <div className="grid gap-4">
        {methods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <motion.label
              key={method.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative flex cursor-pointer items-center gap-4 rounded-2xl border p-4 transition-all
                ${isSelected
                  ? 'border-[#FF6699] bg-[#FFF8FA] shadow-[0_4px_20px_rgba(255,102,153,0.15)]'
                  : 'border-gray-200 bg-white hover:border-[#FF6699] hover:shadow-[0_4px_20px_rgba(255,102,153,0.08)]'
                }
              `}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={isSelected}
                onChange={() => onChange(method.id)}
                className="sr-only"
              />

              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${isSelected ? 'bg-[#FF6699]' : 'bg-gray-100'}`}>
                <Icon name={method.icon} className={`h-5 w-5 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
              </div>

              <div className="flex-1">
                <p className="font-semibold text-[#222222]">{method.label}</p>
                <p className="text-sm text-gray-500">{method.description}</p>
              </div>

              <div className={`h-5 w-5 rounded-full border-2 ${isSelected ? 'border-[#FF6699]' : 'border-gray-300'}`}>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="h-full w-full rounded-full bg-[#FF6699]"
                  />
                )}
              </div>
            </motion.label>
          );
        })}
      </div>
    </motion.div>
  );
}