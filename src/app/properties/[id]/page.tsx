'use client';
import Image from 'next/image';
import { useParams } from 'next/navigation';

// Sample data - In a real app, this would come from an API or database
const properties: { [key: string]: { id: string; title: string; price: number; location: string; bedrooms: number; bathrooms: number; sqft: number; imageUrl: string; description: string; features: string[]; agent: { name: string; phone: string; email: string; image: string; }; }; } = {
  '1': {
    id: '1',
    title: 'Modern Luxury Villa',
    price: 1250000,
    location: 'Beverly Hills, CA',
    bedrooms: 5,
    bathrooms: 4,
    sqft: 4500,
    imageUrl: '/images/apt-1.webp',
    description: 'This stunning modern villa offers the perfect blend of luxury and comfort. Features include a gourmet kitchen, spacious master suite, and resort-style pool.',
    features: [
      'Gourmet Kitchen',
      'Pool',
      'Home Theater',
      'Wine Cellar',
      'Smart Home Technology',
      '3-Car Garage'
    ],
    agent: {
      name: 'John Smith',
      phone: '(555) 123-4567',
      email: 'john@billykhomes.com',
      image: '/images/apt-1.webp'
    }
  },
  '2': {
    id: '2',
    title: 'Oceanfront Paradise',
    price: 2100000,
    location: 'Malibu, CA',
    bedrooms: 4,
    bathrooms: 3,
    sqft: 3800,
    imageUrl: '/images/apt-2.webp',
    description: 'Experience luxury beachfront living in this stunning oceanfront property. Enjoy breathtaking views and direct beach access.',
    features: [
      'Ocean Views',
      'Private Beach Access',
      'Infinity Pool',
      'Outdoor Kitchen',
      'Floor-to-Ceiling Windows',
      'Guest House'
    ],
    agent: {
      name: 'Sarah Johnson',
      phone: '(555) 234-5678',
      email: 'sarah@billykhomes.com',
      image: '/images/apt-2.webp'
    }
  },
  '3': {
    id: '3',
    title: 'Downtown Penthouse',
    price: 890000,
    location: 'Los Angeles, CA',
    bedrooms: 3,
    bathrooms: 2,
    sqft: 2200,
    imageUrl: '/images/apt-3.webp',
    description: 'Live in the heart of downtown in this luxurious penthouse with stunning city views and modern amenities.',
    features: [
      'City Views',
      'Private Terrace',
      'Concierge Service',
      'Fitness Center',
      'Valet Parking',
      'Wine Storage'
    ],
    agent: {
      name: 'Michael Brown',
      phone: '(555) 345-6789',
      email: 'michael@billykhomes.com',
      image: '/images/apt-3.webp'
    }
  }
};
export default function PropertyDetails() {
  const params = useParams();
  const id = params.id as string;
  const property = properties[id];

  if (!property) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-2xl font-bold text-gray-900">Property not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Property Images */}
        <div className="relative h-[400px] lg:h-[600px]">
          <Image
            src={property.imageUrl}
            alt={property.title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        {/* Property Details */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{property.title}</h1>
          <p className="text-4xl font-bold text-blue-600 mb-6">${property.price.toLocaleString()}</p>
          
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 bg-gray-100 rounded-lg">
              <p className="text-gray-600">Bedrooms</p>
              <p className="text-xl font-semibold">{property.bedrooms}</p>
            </div>
            <div className="text-center p-4 bg-gray-100 rounded-lg">
              <p className="text-gray-600">Bathrooms</p>
              <p className="text-xl font-semibold">{property.bathrooms}</p>
            </div>
            <div className="text-center p-4 bg-gray-100 rounded-lg">
              <p className="text-gray-600">Square Feet</p>
              <p className="text-xl font-semibold">{property.sqft.toLocaleString()}</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Description</h2>
            <p className="text-gray-600">{property.description}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="grid grid-cols-2 gap-4">
              {property.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Agent Information */}
          <div className="bg-gray-100 p-6 rounded-lg">
            <h2 className="text-2xl font-semibold mb-4">Contact Agent</h2>
            <div className="flex items-center">
              <div className="relative w-16 h-16 mr-4">
                <Image
                  src={property.agent.image}
                  alt={property.agent.name}
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <h3 className="font-semibold text-lg">{property.agent.name}</h3>
                <p className="text-gray-600">{property.agent.phone}</p>
                <p className="text-gray-600">{property.agent.email}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
