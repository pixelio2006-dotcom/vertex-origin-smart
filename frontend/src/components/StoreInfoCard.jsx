import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function StoreInfoCard({ address, email, phone }) {
  return (
    <div className="font-['Inter'] bg-[#FFF8FA] text-[#222222] rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.06)] p-8 md:p-10">
      <h3 className="font-['Playfair_Display'] text-2xl md:text-3xl font-semibold mb-6">Visit Our Boutique</h3>
      
      <div className="space-y-5">
        <div className="flex items-start gap-4">
          <div className="mt-1 text-[#FF6699]">
            <Icon name="MapPin" className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-sm uppercase tracking-wider text-gray-500">Address</p>
            <p className="text-base leading-relaxed">{address}</p>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="mt-1 text-[#FF6699]">
            <Icon name="Mail" className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-sm uppercase tracking-wider text-gray-500">Email</p>
            <a href={`mailto:${email}`} className="text-base hover:text-[#FF6699] transition-colors duration-300">
              {email}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-4">
          <div className="mt-1 text-[#FF6699]">
            <Icon name="Phone" className="w-5 h-5" />
          </div>
          <div>
            <p className="font-medium text-sm uppercase tracking-wider text-gray-500">Phone</p>
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-base hover:text-[#FF6699] transition-colors duration-300">
              {phone}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200">
        <p className="text-sm text-gray-600">We’re here to help you find the perfect gown for your special moment.</p>
      </div>
    </div>
  );
}