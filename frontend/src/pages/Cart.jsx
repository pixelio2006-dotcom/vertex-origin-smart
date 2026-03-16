import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Elegant Dress",
  price: () => parseFloat(faker.commerce?.price?.() || "89.99"),
  size: () => ["XS","S","M","L","XL"][Math.floor(Math.random()*5)],
  int: (min,max) => faker.number?.int?.({min,max}) || Math.floor(Math.random()*(max-min+1))+min,
};

const generateMockCart = () => ({
  cart_items: Array.from({length: fake.int(1,4)}, () => ({
    product_id: fake.uuid(),
    name: fake.productName(),
    image: "https://images.pexels.com/photos/26555495/pexels-photo-26555495.jpeg",
    price: fake.price(),
    quantity: fake.int(1,3),
    size: fake.size(),
  })),
  subtotal: 0,
  tax: 0,
  total: 0,
});

function Cart() {
  const [cart, setCart] = useState(() => {
    const data = generateMockCart();
    data.subtotal = data.cart_items.reduce((s,i)=>s+i.price*i.quantity,0);
    data.tax = data.subtotal*0.08;
    data.total = data.subtotal+data.tax;
    return data;
  });

  const handleUpdateQuantity = (id,q) => {
    setCart(prev=>{
      const items = prev.cart_items.map(i=>i.product_id===id?{...i,quantity:Math.max(1,q)}:i);
      const sub = items.reduce((s,i)=>s+i.price*i.quantity,0);
      return {...prev,cart_items:items,subtotal:sub,tax:sub*0.08,total:sub*1.08};
    });
  };

  const handleRemove = (id) => {
    setCart(prev=>{
      const items = prev.cart_items.filter(i=>i.product_id!==id);
      const sub = items.reduce((s,i)=>s+i.price*i.quantity,0);
      return {...prev,cart_items:items,subtotal:sub,tax:sub*0.08,total:sub*1.08};
    });
  };

  const navLinks = [
    {label:"Home",route:"/"},
    {label:"Shop Dresses",route:"/products"},
    {label:"Cart",route:"/cart"},
    {label:"Contact",route:"/contact"}
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8FA] font-['Inter']">
      <Header navigationLinks={navLinks} />
      <main className="flex-1 container mx-auto px-4 md:px-6 py-12 md:py-24">
        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.8}}
          className="max-w-6xl mx-auto"
        >
          <h1 className="font-['Playfair_Display'] text-4xl md:text-5xl text-[#222222] mb-8">Your Cart</h1>
          {cart.cart_items.length===0?(
            <div className="text-center py-16">
              <p className="text-gray-600 mb-6">Your cart is empty.</p>
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-[#FF6699] text-white rounded-2xl hover:bg-[#e65a88] transition-colors duration-300">
                <Icon name="ArrowLeft" className="w-4 h-4" />
                Continue Shopping
              </Link>
            </div>
          ): (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              <div className="lg:col-span-2 space-y-6">
                <AnimatePresence>
                  {cart.cart_items.map(item=> (
                    <CartItem
                      key={item.product_id}
                      {...item}
                      onIncrease={()=>handleUpdateQuantity(item.product_id,item.quantity+1)}
                      onDecrease={()=>handleUpdateQuantity(item.product_id,item.quantity-1)}
                      onRemove={()=>handleRemove(item.product_id)}
                    />
                  ))}
                </AnimatePresence>
              </div>
              <div className="lg:col-span-1">
                <CartSummary
                  items={cart.cart_items}
                  subtotal={cart.subtotal}
                  tax={cart.tax}
                  total={cart.total}
                  onCheckout={()=>window.location.href='/checkout'}
                />
              </div>
            </div>
          )}
        </motion.div>
      </main>
      <Footer footerLinks={navLinks} />
    </div>
  );
}

export default Cart;