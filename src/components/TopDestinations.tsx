'use client';

import Image from 'next/image';
import { Navigation } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import Spring from './design/Spring';

const destinations = [
  {
    id: 1,
    image: '/images/destinations/rome.png',
    location: 'Rome, Italy',
    duration: '10 Days Trip',
    price: '$5.42k',
  },
  {
    id: 2,
    image: '/images/destinations/london.png',
    location: 'London, UK',
    duration: '12 Days Trip',
    price: '$4.2k',
  },
  {
    id: 3,
    image: '/images/destinations/europe.png',
    location: 'Full Europe',
    duration: '28 Days Trip',
    price: '$15k',
  },
];

function DestinationCard({ destination, index }: { destination: typeof destinations[0]; index: number }) {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <div
      ref={ref}
      className={`group relative ${
        inView ? 'animate-fade-in-up' : 'opacity-0'
      }`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="relative overflow-hidden rounded-3xl shadow-[0px_20px_60px_0px_rgba(0,0,0,0.08)] transition-all duration-500 hover:shadow-[0px_30px_80px_0px_rgba(0,0,0,0.12)] hover:scale-105 cursor-pointer">
        {/* Image */}
        <div className="relative w-full h-114.25">
          <Image
            src={destination.image}
            alt={destination.location}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-bl-3xl rounded-br-3xl p-6 space-y-4">
          {/* Location and Price */}
          <div className="flex items-center justify-between">
            <h3 className="text-gray-500 text-lg font-normal font-['Poppins'] group-hover:text-indigo-950 transition-colors duration-300">
              {destination.location}
            </h3>
            <span className="text-gray-500 text-lg font-normal font-['Poppins'] group-hover:text-amber-500 transition-colors duration-300">
              {destination.price}
            </span>
          </div>

          {/* Duration */}
          <div className="flex items-center gap-3">
            <Navigation className="w-5 h-5 text-gray-500 group-hover:text-amber-500 transition-colors duration-300" />
            <span className="text-gray-500 text-base font-normal font-['Poppins']">
              {destination.duration}
            </span>
          </div>
        </div>

        {/* Decorative border on hover */}
        <div className="absolute inset-0 border-2 border-amber-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      </div>
    </div>
  );
}

export default function TopDestinations() {
  const { ref: headerRef, inView: headerInView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  return (
    <section className="relative w-full py-20 md:py-28 bg-linear-to-b from-white to-gray-50/50">
      {/* Decorative element - right side */}
      <div className="absolute top-1/2 right-0 w-24 h-64 border border-slate-300 opacity-30 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`text-center mb-16 ${
            headerInView ? 'animate-fade-in-up' : 'opacity-0'
          }`}
        >
          <p className="text-gray-500 text-lg font-semibold font-['Poppins'] uppercase tracking-wider mb-3">
            Top Selling
          </p>
          <h2 className="text-indigo-950 text-4xl md:text-5xl lg:text-6xl font-bold font-['Volkhov'] capitalize">
            Top Destinations
          </h2>
        </div>

        {/* Destinations Grid */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 z-20">
          {destinations.map((destination, index) => (
            <DestinationCard key={destination.id} destination={destination} index={index} />
          ))}
          <Spring className="absolute -bottom-35 rotate-90 right-1/2 lg:-right-14 lg:bottom-10 lg:rotate-0 -z-10" />
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out both;
        }
      `}</style>
    </section>
  );
}
