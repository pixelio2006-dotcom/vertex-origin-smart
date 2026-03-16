import React, { lazy, Suspense } from 'react';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import CategoryGrid from '../components/CategoryGrid';
import FeaturedProductsGrid from '../components/FeaturedProductsGrid';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Elegant Gown",
  price: () => parseFloat(faker.commerce?.price?.() || "129.99"),
  category: () => faker.commerce?.department?.() || "Evening Dresses",
  paragraph: () => faker.lorem?.paragraph?.() || "A beautiful gown for special occasions.",
  int: (o={min:1,max:99}) => faker.number?.int?.(o) || Math.floor(Math.random()*99)+1
};

const generateCategories = () => [
  { id: fake.uuid(), name: "Evening Dresses", slug: "evening-dresses", description: "Sophisticated gowns for formal events", image: "https://images.pexels.com/photos/30418852/pexels-photo-30418852.jpeg", count: fake.int({min:12,max:24}) },
  { id: fake.uuid(), name: "Casual Dresses", slug: "casual-dresses", description: "Comfortable everyday elegance", image: "https://images.pexels.com/photos/2978628/pexels-photo-2978628.jpeg", count: fake.int({min:8,max:18}) },
  { id: fake.uuid(), name: "Wedding Gowns", slug: "wedding-gowns", description: "Dream dresses for your special day", image: "https://images.pexels.com/photos/1721944/pexels-photo-1721944.jpeg", count: fake.int({min:6,max:15}) },
  { id: fake.uuid(), name: "Cocktail Dresses", slug: "cocktail-dresses", description: "Chic styles for social gatherings", image: "https://images.pexels.com/photos/11035323/pexels-photo-11035323.jpeg", count: fake.int({min:10,max:20}) }
];

const generateFeaturedProducts = (count=6) => Array.from({length:count},()=>({
  id: fake.uuid(),
  name: fake.productName(),
  price: fake.price(),
  description: fake.paragraph(),
  image: "https://images.pexels.com/photos/5761288/pexels-photo-5761288.jpeg"
}));

const Footer = lazy(() => import('../components/Footer'));

export default function Home() {
  const categories = generateCategories();
  const featuredProducts = generateFeaturedProducts();

  const navigationLinks = [
    { label: "Home", route: "/" },
    { label: "Shop Dresses", route: "/products" },
    { label: "Cart", route: "/cart" },
    { label: "Contact", route: "/contact" }
  ];

  return (
    <div className="min-h-screen bg-[#FFF8FA] font-['Inter']">
      <Header navigationLinks={navigationLinks} />
      <main>
        <HeroBanner
          image="https://images.pexels.com/photos/32551068/pexels-photo-32551068.jpeg"
          headline="Discover Your Perfect Gown"
          subheadline="Timeless elegance meets modern style in every stitch"
          ctaText="Shop Collection"
          ctaLink="/products"
        />
        <CategoryGrid categories={categories} />
        <FeaturedProductsGrid products={featuredProducts} />
      </main>
      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}