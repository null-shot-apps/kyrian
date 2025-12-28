'use client';

import { useState } from 'react';

const cars = [
  {
    id: 1,
    name: 'Tesla Model S',
    price: '$89,990',
    image: '🚗',
    features: ['Autopilot', '405 mi range', '0-60 in 3.1s', 'Premium interior'],
    specs: { power: '670 hp', seats: 5, type: 'Electric' }
  },
  {
    id: 2,
    name: 'BMW M4',
    price: '$74,900',
    image: '🏎️',
    features: ['Twin-turbo engine', 'Sport suspension', 'M Sport brakes', 'Carbon fiber roof'],
    specs: { power: '503 hp', seats: 4, type: 'Gas' }
  },
  {
    id: 3,
    name: 'Porsche 911',
    price: '$106,100',
    image: '🚙',
    features: ['Iconic design', 'Rear-engine layout', 'PDK transmission', 'Sport Chrono'],
    specs: { power: '379 hp', seats: 4, type: 'Gas' }
  },
  {
    id: 4,
    name: 'Mercedes EQS',
    price: '$104,400',
    image: '🚘',
    features: ['MBUX Hyperscreen', '350 mi range', 'Air suspension', 'Luxury interior'],
    specs: { power: '329 hp', seats: 5, type: 'Electric' }
  }
];

export default function CarShowcase() {
  const [selectedCar, setSelectedCar] = useState(cars[0]);
  const [activeTab, setActiveTab] = useState('features');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold">AutoSelect</h1>
          <p className="text-sm text-white/60">Find your perfect car</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cars.map((car) => (
            <button
              key={car.id}
              onClick={() => setSelectedCar(car)}
              className={`p-6 rounded-xl border-2 transition-all text-left ${
                selectedCar.id === car.id
                  ? 'border-blue-500 bg-blue-500/10'
                  : 'border-white/10 bg-white/5 hover:border-white/20'
              }`}
            >
              <div className="text-5xl mb-3">{car.image}</div>
              <h3 className="font-semibold text-lg mb-1">{car.name}</h3>
              <p className="text-blue-400 font-bold">{car.price}</p>
            </button>
          ))}
        </div>

        {/* Selected Car Details */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 overflow-hidden">
          {/* Car Header */}
          <div className="p-8 border-b border-white/10">
            <div className="flex items-center gap-6">
              <div className="text-8xl">{selectedCar.image}</div>
              <div>
                <h2 className="text-4xl font-bold mb-2">{selectedCar.name}</h2>
                <p className="text-3xl text-blue-400 font-bold">{selectedCar.price}</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-white/10">
            <button
              onClick={() => setActiveTab('features')}
              className={`px-8 py-4 font-semibold transition-colors ${
                activeTab === 'features'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Features
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-8 py-4 font-semibold transition-colors ${
                activeTab === 'specs'
                  ? 'text-blue-400 border-b-2 border-blue-400'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Specifications
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCar.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                    <span className="text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-white/60 text-sm mb-2">Power</p>
                  <p className="text-2xl font-bold">{selectedCar.specs.power}</p>
                </div>
                <div className="p-6 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-white/60 text-sm mb-2">Seats</p>
                  <p className="text-2xl font-bold">{selectedCar.specs.seats}</p>
                </div>
                <div className="p-6 bg-white/5 rounded-lg border border-white/10">
                  <p className="text-white/60 text-sm mb-2">Type</p>
                  <p className="text-2xl font-bold">{selectedCar.specs.type}</p>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <div className="p-8 border-t border-white/10">
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-lg transition-colors">
              Schedule Test Drive
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

