'use client';
import { useState } from 'react';
import PropertyCard from '@/components/PropertyCard';

// Sample data - In a real app, this would come from an API or database
const allProperties = [
  {
    id: '1',
    title: 'Modern Luxury Villa',
    price: 1250000,
    location: 'Beverly Hills, CA',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4500,
    imageUrl: '/property1.jpg',
  },
  {
    id: '2',
    title: 'Oceanfront Paradise',
    price: 2100000,
    location: 'Malibu, CA',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    imageUrl: '/property2.jpg',
  },
  {
    id: '3',
    title: 'Downtown Penthouse',
    price: 890000,
    location: 'Los Angeles, CA',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    imageUrl: '/property3.jpg',
  },
  // Add more properties as needed
];

export default function Properties() {
  const [priceRange, setPriceRange] = useState('all');
  const [location, setLocation] = useState('all');
  const [bedrooms, setBedrooms] = useState('all');

  // Filter properties based on selected filters
  const filteredProperties = allProperties.filter(property => {
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      if (property.price < min || property.price > max) return false;
    }
    if (location !== 'all' && property.location !== location) return false;
    if (bedrooms !== 'all' && property.bedrooms !== Number(bedrooms)) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Available Properties</h1>
      
      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="all">All Prices</option>
              <option value="0-500000">Under $500,000</option>
              <option value="500000-1000000">$500,000 - $1,000,000</option>
              <option value="1000000-2000000">$1,000,000 - $2,000,000</option>
              <option value="2000000-999999999">$2,000,000+</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="all">All Locations</option>
              <option value="Beverly Hills, CA">Beverly Hills</option>
              <option value="Malibu, CA">Malibu</option>
              <option value="Los Angeles, CA">Los Angeles</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bedrooms
            </label>
            <select
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2"
            >
              <option value="all">Any</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5+</option>
            </select>
          </div>
        </div>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map((property) => (
          <PropertyCard key={property.id} {...property} />
        ))}
      </div>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
