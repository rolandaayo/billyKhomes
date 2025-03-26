"use client"
import Image from "next/image";
import Hero from '@/components/Hero';
import PropertyCard from '@/components/PropertyCard';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Sample data - In a real app, this would come from an API or database
const featuredProperties = [
  {
    id: '1',
    title: 'Modern Luxury Villa',
    price: 1250000,
    location: 'Beverly Hills, CA',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4500,
    imageUrl: '/images/apt-1.webp',
    amenities: ['Pool', 'Smart Home', 'Garden', 'Security System'],
    yearBuilt: 2020,
  },
  {
    id: '2',
    title: 'Oceanfront Paradise',
    price: 2100000,
    location: 'Malibu, CA',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    imageUrl: '/images/apt-2.webp',
    amenities: ['Beach Access', 'Wine Cellar', 'Home Theater', 'Spa'],
    yearBuilt: 2019,
  },
  {
    id: '3',
    title: 'Downtown Penthouse',
    price: 890000,
    location: 'Los Angeles, CA',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    imageUrl: '/images/apt-3.webp',
    amenities: ['Rooftop Deck', 'Gym', 'Concierge', 'Parking'],
    yearBuilt: 2021,
  },
];

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [filteredProperties, setFilteredProperties] = useState(featuredProperties);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  const filterProperties = (filter: string) => {
    setActiveFilter(filter);
    if (filter === 'all') {
      setFilteredProperties(featuredProperties);
    } else {
      setFilteredProperties(
        featuredProperties.filter(property => 
          filter === 'luxury' ? property.price > 1500000 : property.price <= 1500000
        )
      );
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-4 sm:p-8 pb-20 gap-8 sm:gap-16 font-[family-name:var(--font-geist-sans)]"
    >
      <main className="flex flex-col gap-6 sm:gap-8 row-start-2 items-center sm:items-start w-full">
        <Hero />
        
        <section className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-8 sm:py-12 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 sm:mb-8 gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Featured Properties</h2>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
              <button 
                onClick={() => filterProperties('all')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base ${activeFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                All
              </button>
              <button 
                onClick={() => filterProperties('luxury')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base ${activeFilter === 'luxury' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Luxury
              </button>
              <button 
                onClick={() => filterProperties('standard')}
                className={`px-3 sm:px-4 py-2 rounded-lg text-sm sm:text-base ${activeFilter === 'standard' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              >
                Standard
              </button>
            </div>
          </div>
          
          {isLoading ? (
            <div className="flex justify-center items-center h-48 sm:h-64">
              <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-t-2 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <motion.div 
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8"
            >
              {filteredProperties.map((property) => (
                <motion.div
                  key={property.id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <PropertyCard {...property} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>

        <section className="bg-gradient-to-r from-gray-100 to-gray-200 py-8 sm:py-12 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 text-center sm:text-left">Rental Fees</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  alert(`Application Fee Process:\n\n1. Click the 'Pay Application Fee' button below\n2. Fill in your personal information\n3. Submit your $50 payment via credit/debit card\n4. Wait for confirmation email\n5. Background and credit check will be initiated\n6. Results will be sent within 2-3 business days`)
                }}
                className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold ml-3">Application Fee</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600">One-time fee of $50 per adult applicant for background and credit check.</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  alert(`Security Deposit Process:\n\n1. Complete application process first\n2. Once approved, pay security deposit equal to one month's rent\n3. Payment can be made via bank transfer or certified check\n4. Sign deposit agreement\n5. Receive deposit confirmation\n6. Schedule move-in inspection`)
                }}
                className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold ml-3">Security Deposit</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Equal to one months rent, refundable upon move-out inspection.</p>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                onClick={() => {
                  alert(`Monthly Rent Payment Process:\n\n1. Set up online payment account\n2. Choose payment method (ACH, credit card, or bank transfer)\n3. Schedule automatic payments or manual payments\n4. Rent is due on the 1st of each month\n5. Late fees apply after the 5th\n6. Receive payment confirmation via email`)
                }}
                className="bg-white p-4 sm:p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold ml-3">Monthly Rent</h3>
                </div>
                <p className="text-sm sm:text-base text-gray-600">Due on the 1st of each month, includes basic utilities and maintenance.</p>
              </motion.div>
            </div>
          </div>
        </section>      </main>
      <footer className="row-start-3 flex gap-4 sm:gap-6 flex-wrap items-center justify-center text-sm sm:text-base">
        <motion.a
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={14}
            height={14}
            className="sm:w-4 sm:h-4"
          />
          Learn
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={14}
            height={14}
            className="sm:w-4 sm:h-4"
          />
          Examples
        </motion.a>
        <motion.a
          whileHover={{ scale: 1.1 }}
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={14}
            height={14}
            className="sm:w-4 sm:h-4"
          />
          Go to nextjs.org →
        </motion.a>
      </footer>
    </motion.div>
  );
}